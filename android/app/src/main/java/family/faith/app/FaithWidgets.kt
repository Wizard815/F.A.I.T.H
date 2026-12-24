package family.faith.app

import android.app.Activity
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.res.ColorStateList
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Typeface
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.SystemClock
import android.text.SpannableString
import android.text.Spanned
import android.text.style.StyleSpan
import android.util.TypedValue
import android.view.Gravity
import android.view.View
import android.widget.ArrayAdapter
import android.widget.LinearLayout
import android.widget.ListView
import android.widget.RemoteViews
import android.widget.TextView
import androidx.work.Constraints
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.NetworkType
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.Worker
import androidx.work.WorkerParameters
import java.util.concurrent.TimeUnit
import kotlin.concurrent.thread

/**
 * FAITH's home screen widgets (docs/widgets.md). Hermes Studio designs them,
 * an admin installs them in FAITH, and each phone shows them filled from its
 * own person's board (GET /api/widgets, with this app's own token). Taps only
 * open a FAITH screen, start a chat (you press Send) or refresh. Refreshed every
 * 15 minutes, on a Refresh tap, and when the app opens.
 */
object FaithWidgets {
    const val ACTION_REFRESH = "family.faith.app.WIDGET_REFRESH"
    const val EXTRA_SCREEN = "faith.screen"
    private const val PREFS = "faith_widgets"
    private const val KEY_CACHE = "cache"
    private const val KEY_LINKS = "links"
    private const val WORK_NAME = "faith-widgets-refresh"

    private fun prefs(context: Context) = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    fun links(context: Context): Map<Int, String> = WidgetNodes.decodeLinks(prefs(context).getString(KEY_LINKS, null))

    fun link(context: Context, appWidgetId: Int, id: String) {
        prefs(context).edit().putString(KEY_LINKS, WidgetNodes.encodeLinks(links(context) + (appWidgetId to id))).apply()
    }

    fun unlink(context: Context, appWidgetIds: IntArray) {
        prefs(context).edit().putString(KEY_LINKS, WidgetNodes.encodeLinks(links(context) - appWidgetIds.toSet())).apply()
    }

    fun cached(context: Context): List<WidgetNodes.Widget> = WidgetNodes.parseList(prefs(context).getString(KEY_CACHE, null)).orEmpty()

    private fun ids(context: Context): IntArray =
        AppWidgetManager.getInstance(context).getAppWidgetIds(ComponentName(context, FaithWidgetProvider::class.java))

    fun drawAll(context: Context, error: String = "") {
        val manager = AppWidgetManager.getInstance(context)
        val widgets = cached(context).associateBy { it.id }
        val linked = links(context)
        for (id in ids(context)) manager.updateAppWidget(id, views(context, id, linked[id], linked[id]?.let { widgets[it] }, error))
    }

    /** Ask FAITH for every widget and draw them. Runs on the caller's thread (never the main one). */
    fun refresh(context: Context): Boolean {
        val store = Store(context)
        if (!store.signedIn) { drawAll(context); return true }
        return try {
            val body = store.api().widgets()
            if (WidgetNodes.parseList(body) != null) prefs(context).edit().putString(KEY_CACHE, body).apply()
            drawAll(context); true
        } catch (e: SignedOutError) { drawAll(context); true }
        catch (e: Exception) { drawAll(context, e.message ?: context.getString(R.string.widget_failed)); false }
    }

    fun refreshAsync(context: Context, done: () -> Unit = {}) {
        val app = context.applicationContext
        if (ids(app).isEmpty()) { done(); return }
        thread(name = "faith-widgets") { try { refresh(app) } catch (_: Exception) { } finally { done() } }
    }

    fun schedule(context: Context) {
        val request = PeriodicWorkRequestBuilder<FaithWidgetWorker>(15, TimeUnit.MINUTES)
            .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build()).build()
        WorkManager.getInstance(context).enqueueUniquePeriodicWork(WORK_NAME, ExistingPeriodicWorkPolicy.KEEP, request)
    }

    fun cancelSchedule(context: Context) { WorkManager.getInstance(context).cancelUniqueWork(WORK_NAME) }

    private fun activity(context: Context, code: Int, intent: Intent): PendingIntent =
        PendingIntent.getActivity(context, code, intent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)

    fun views(context: Context, appWidgetId: Int, linkedId: String?, widget: WidgetNodes.Widget?, error: String): RemoteViews {
        val views = RemoteViews(context.packageName, R.layout.widget_faith)
        views.setViewVisibility(R.id.widget_custom, View.GONE)
        views.setViewVisibility(R.id.widget_error, if (error.isNotEmpty() || widget?.error?.isNotEmpty() == true) View.VISIBLE else View.GONE)
        views.setTextViewText(R.id.widget_error, error.ifEmpty { widget?.error.orEmpty() })
        val open = activity(context, appWidgetId * 4, Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        views.setOnClickPendingIntent(R.id.widget_root, open)
        if (widget?.root == null) {
            views.setInt(R.id.widget_bg, "setColorFilter", WidgetNodes.CARD_COLORS.getValue("blue"))
            views.setViewVisibility(R.id.widget_big, View.VISIBLE)
            val signedIn = Store(context).signedIn
            val words = when {
                !signedIn -> R.string.widget_sign_in
                linkedId == null -> R.string.widget_pick
                cached(context).isNotEmpty() -> R.string.widget_gone
                else -> R.string.widget_loading
            }
            views.setTextViewText(R.id.widget_big, context.getString(words))
            if (signedIn && (linkedId == null || words == R.string.widget_gone)) {
                val pick = Intent(context, FaithWidgetPickActivity::class.java).setAction(AppWidgetManager.ACTION_APPWIDGET_CONFIGURE)
                    .putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, appWidgetId).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                views.setOnClickPendingIntent(R.id.widget_root, activity(context, appWidgetId * 4 + 1, pick))
            }
            return views
        }
        views.setInt(R.id.widget_bg, "setColorFilter", widget.color)
        views.setViewVisibility(R.id.widget_big, View.GONE)
        views.setViewVisibility(R.id.widget_custom, View.VISIBLE)
        views.removeAllViews(R.id.widget_custom)
        views.addView(R.id.widget_custom, WidgetDrawer(context, appWidgetId, widget.id).draw(widget.root, inRow = false))
        return views
    }
}

/**
 * Draws a layout with real views: one small layout file per piece (node_*.xml),
 * nested with addView. Copied from Studio Own's Drawer, without ticking lists
 * or Home Assistant: FAITH's widgets only show, open, chat and refresh.
 */
class WidgetDrawer(private val context: Context, private val appWidgetId: Int, private val widgetId: String) {
    private val density = context.resources.displayMetrics.density
    private fun dp(value: Int): Int = (value * density).toInt()
    private val auto = WidgetNodes.NODE_COLORS.getValue("auto")

    fun draw(node: WidgetNodes.Node, inRow: Boolean, fill: Boolean = inRow): RemoteViews = when (node.type) {
        "column", "row", "stack" -> box(node, inRow)
        "text" -> text(node, if (fill) "fill" else if (inRow) "own" else "")
        "icon" -> text(node, if (inRow) "own" else "")
        "chip", "button" -> pill(node)
        "progress" -> progress(node, inRow)
        "spark" -> spark(node, inRow)
        "list" -> list(node, inRow)
        "timer" -> timer(node)
        "spacer" -> RemoteViews(context.packageName, R.layout.node_spacer)
        else -> RemoteViews(context.packageName, if (inRow) R.layout.node_divider_v else R.layout.node_divider_h)
    }

    private fun box(node: WidgetNodes.Node, inRow: Boolean): RemoteViews {
        val layout = when (node.type) {
            "row" -> if (inRow) R.layout.node_row_w else R.layout.node_row
            "stack" -> R.layout.node_stack
            else -> if (inRow) R.layout.node_column_w else R.layout.node_column
        }
        val views = RemoteViews(context.packageName, layout)
        if (node.bg != null) { views.setViewVisibility(R.id.node_bg, View.VISIBLE); tint(views, R.id.node_bg, node.bg) }
        val pad = dp(node.pad ?: if (node.bg != null) 8 else 0)
        views.setViewPadding(R.id.node_box, pad, pad, pad, pad)
        val row = node.type == "row"
        val spacer = node.children.any { it.type == "spacer" }
        if (node.type != "stack") views.setInt(R.id.node_box, "setGravity", gravity(node.align, row))
        node.children.forEachIndexed { index, kid ->
            if (index > 0 && node.gap > 0 && node.type != "stack") {
                val gap = RemoteViews(context.packageName, R.layout.node_gap)
                if (row) gap.setViewPadding(R.id.node_gap, dp(node.gap), 0, 0, 0) else gap.setViewPadding(R.id.node_gap, 0, dp(node.gap), 0, 0)
                views.addView(R.id.node_box, gap)
            }
            views.addView(R.id.node_box, draw(kid, inRow = row, fill = row && !spacer))
        }
        tap(views, R.id.node_frame, node)
        return views
    }

    /** A colour filter keeps the shape's own alpha, so see-through colours ("glass") set the image's alpha too. */
    private fun tint(views: RemoteViews, viewId: Int, color: Int) {
        views.setInt(viewId, "setColorFilter", color or 0xFF000000.toInt())
        views.setInt(viewId, "setImageAlpha", (color ushr 24) and 0xFF)
    }

    private fun gravity(align: String, row: Boolean): Int {
        val along = when (align) { "center" -> if (row) Gravity.CENTER_VERTICAL else Gravity.CENTER_HORIZONTAL; "end" -> if (row) Gravity.BOTTOM else Gravity.END; else -> if (row) Gravity.TOP else Gravity.START }
        return if (row) along or Gravity.START else along or Gravity.TOP
    }

    private fun styled(text: String, bold: Boolean): CharSequence =
        if (!bold) text else SpannableString(text).apply { setSpan(StyleSpan(Typeface.BOLD), 0, length, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE) }

    private fun text(node: WidgetNodes.Node, width: String): RemoteViews {
        // TextView.setGravity is not a RemoteViews call, so each alignment has its own layout.
        val fill = width == "fill"
        val layout = when {
            width == "own" -> R.layout.node_text_r
            node.align == "center" -> if (fill) R.layout.node_text_c_w else R.layout.node_text_c
            node.align == "end" -> if (fill) R.layout.node_text_e_w else R.layout.node_text_e
            else -> if (fill) R.layout.node_text_w else R.layout.node_text
        }
        val views = RemoteViews(context.packageName, layout)
        val icon = node.type == "icon"
        views.setTextViewText(R.id.node_text, styled(if (icon) WidgetNodes.glyph(node.icon) else node.text, node.bold))
        views.setTextViewTextSize(R.id.node_text, TypedValue.COMPLEX_UNIT_SP, node.size ?: if (icon) 19f else 15f)
        views.setTextColor(R.id.node_text, node.color ?: auto)
        views.setInt(R.id.node_text, "setMaxLines", if (node.lines > 0) node.lines else 2)
        if (icon) views.setContentDescription(R.id.node_text, node.icon)
        tap(views, R.id.node_text, node)
        return views
    }

    private fun pill(node: WidgetNodes.Node): RemoteViews {
        val button = node.type == "button"
        val views = RemoteViews(context.packageName, if (button) R.layout.node_button else R.layout.node_chip)
        tint(views, R.id.node_bg, node.bg ?: if (button) 0xFFFFFFFF.toInt() else WidgetNodes.NODE_COLORS.getValue("glass"))
        views.setTextViewText(R.id.node_text, styled(node.text, node.bold || button))
        views.setTextViewTextSize(R.id.node_text, TypedValue.COMPLEX_UNIT_SP, node.size ?: if (button) 15f else 13f)
        views.setTextColor(R.id.node_text, node.color ?: if (button && node.bg == null) 0xFF1E3A78.toInt() else auto)
        tap(views, R.id.node_frame, node)
        return views
    }

    private fun progress(node: WidgetNodes.Node, inRow: Boolean): RemoteViews {
        val views = RemoteViews(context.packageName, if (inRow) R.layout.node_progress_w else R.layout.node_progress)
        views.setProgressBar(R.id.node_progress, 1000, node.progress, false)
        if (Build.VERSION.SDK_INT >= 31) views.setColorStateList(R.id.node_progress, "setProgressTintList", ColorStateList.valueOf(node.color ?: auto))
        views.setContentDescription(R.id.node_progress, "${node.progress / 10}%")
        tap(views, R.id.node_progress, node)
        return views
    }

    private fun spark(node: WidgetNodes.Node, inRow: Boolean): RemoteViews {
        val views = RemoteViews(context.packageName, if (inRow) R.layout.node_spark_w else R.layout.node_spark)
        val width = dp(if (inRow) 120 else 240).coerceAtMost(720)
        val height = dp(36).coerceAtMost(144)
        val bitmap = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
        val ys = WidgetNodes.sparkline(node.points)
        if (ys.isNotEmpty()) {
            val stroke = 2f * density
            val paint = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = node.color ?: auto; style = Paint.Style.STROKE; strokeWidth = stroke; strokeJoin = Paint.Join.ROUND; strokeCap = Paint.Cap.ROUND }
            val path = Path()
            val step = if (ys.size > 1) (width - 2 * stroke) / (ys.size - 1) else 0f
            ys.forEachIndexed { i, y -> val x = stroke + step * i; val py = stroke + y * (height - 2 * stroke); if (i == 0) path.moveTo(x, py) else path.lineTo(x, py) }
            if (ys.size == 1) path.lineTo(width - stroke, stroke + ys[0] * (height - 2 * stroke))
            Canvas(bitmap).drawPath(path, paint)
        }
        views.setImageViewBitmap(R.id.node_spark, bitmap)
        views.setContentDescription(R.id.node_spark, node.points.lastOrNull()?.let { "Last ${"%.0f".format(it)}" } ?: "No data")
        tap(views, R.id.node_spark, node)
        return views
    }

    private fun list(node: WidgetNodes.Node, inRow: Boolean): RemoteViews {
        val views = RemoteViews(context.packageName, if (inRow) R.layout.node_list_w else R.layout.node_list)
        val rows = node.items.ifEmpty { listOf(WidgetNodes.Item(context.getString(R.string.widget_list_empty))) }
        for (item in rows) {
            val row = RemoteViews(context.packageName, R.layout.node_item)
            row.setTextViewText(R.id.node_text, if (node.items.isEmpty()) item.title else "•  ${item.title}")
            views.addView(R.id.node_box, row)
        }
        return views
    }

    private fun timer(node: WidgetNodes.Node): RemoteViews {
        val left = node.at - System.currentTimeMillis()
        if (left !in 1 until 24 * 3_600_000L) {
            val words = if (node.at <= 0) "—" else WidgetNodes.countdown(node.at, System.currentTimeMillis())
            return text(node.copy(type = "text", text = if (node.text.isBlank()) words else "${node.text} ${words.removePrefix("In ")}"), "")
        }
        val views = RemoteViews(context.packageName, R.layout.node_timer)
        views.setChronometer(R.id.node_timer, SystemClock.elapsedRealtime() + left, WidgetNodes.timerFormat(node.text), true)
        views.setChronometerCountDown(R.id.node_timer, true)
        views.setTextViewTextSize(R.id.node_timer, TypedValue.COMPLEX_UNIT_SP, node.size ?: 15f)
        views.setTextColor(R.id.node_timer, node.color ?: auto)
        tap(views, R.id.node_timer, node)
        return views
    }

    /** A unique link per piece, so Android keeps each tap's PendingIntent apart. */
    private fun key(node: String): Uri = Uri.parse("faith-widget://w/$appWidgetId/$widgetId/$node")

    private fun tap(views: RemoteViews, viewId: Int, node: WidgetNodes.Node) {
        if (!node.tap) return
        val pending = when {
            node.open.isNotEmpty() -> PendingIntent.getActivity(context, 0,
                Intent(context, MainActivity::class.java).setData(key(node.id)).putExtra(FaithWidgets.EXTRA_SCREEN, node.open).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
            // A chat starts like Share → FAITH with text: it lands in the box, you press Send.
            node.chat.isNotEmpty() -> PendingIntent.getActivity(context, 0,
                Intent(Intent.ACTION_SEND).setClass(context, MainActivity::class.java).setType("text/plain").setData(key(node.id))
                    .putExtra(Intent.EXTRA_TEXT, node.chat).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
            else -> PendingIntent.getBroadcast(context, 0,
                Intent(context, FaithWidgetProvider::class.java).setAction(FaithWidgets.ACTION_REFRESH).setData(key(node.id)),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        }
        views.setOnClickPendingIntent(viewId, pending)
    }
}

class FaithWidgetProvider : AppWidgetProvider() {
    override fun onUpdate(context: Context, appWidgetManager: AppWidgetManager, appWidgetIds: IntArray) {
        FaithWidgets.drawAll(context)
        FaithWidgets.schedule(context)
        val pending = goAsync()
        FaithWidgets.refreshAsync(context) { pending.finish() }
    }

    override fun onDeleted(context: Context, appWidgetIds: IntArray) { FaithWidgets.unlink(context, appWidgetIds) }

    override fun onDisabled(context: Context) { FaithWidgets.cancelSchedule(context) }

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action != FaithWidgets.ACTION_REFRESH) { super.onReceive(context, intent); return }
        val pending = goAsync()
        FaithWidgets.refreshAsync(context) { pending.finish() }
    }
}

/** Refreshes the widgets every 15 minutes while any is on the home screen. */
class FaithWidgetWorker(context: Context, params: WorkerParameters) : Worker(context, params) {
    override fun doWork(): Result = if (FaithWidgets.refresh(applicationContext)) Result.success() else Result.retry()
}

/** Placing a widget: pick which FAITH widget it shows. */
class FaithWidgetPickActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val appWidgetId = intent?.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID) ?: AppWidgetManager.INVALID_APPWIDGET_ID
        setResult(RESULT_CANCELED, Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, appWidgetId))
        if (appWidgetId == AppWidgetManager.INVALID_APPWIDGET_ID) { finish(); return }
        val padding = (16 * resources.displayMetrics.density).toInt()
        val layout = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setPadding(padding, padding, padding, padding) }
        val status = TextView(this).apply { text = getString(R.string.widget_loading); textSize = 16f; setPadding(0, 0, 0, padding) }
        val list = ListView(this)
        layout.addView(status)
        layout.addView(list, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f))
        setContentView(layout)
        if (!Store(this).signedIn) { status.text = getString(R.string.widget_sign_in); return }
        thread(name = "faith-widgets-pick") {
            val ok = FaithWidgets.refresh(this)
            val widgets = FaithWidgets.cached(this)
            runOnUiThread {
                if (isFinishing) return@runOnUiThread
                if (widgets.isEmpty()) { status.text = getString(if (ok) R.string.widget_none else R.string.widget_failed); return@runOnUiThread }
                status.text = getString(R.string.widget_pick)
                list.adapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, widgets.map { "${WidgetNodes.glyph(it.icon)}  ${it.title}" })
                list.setOnItemClickListener { _, _, position, _ ->
                    FaithWidgets.link(this, appWidgetId, widgets[position].id)
                    FaithWidgets.drawAll(this)
                    FaithWidgets.schedule(this)
                    setResult(RESULT_OK, Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, appWidgetId))
                    finish()
                }
            }
        }
    }
}
