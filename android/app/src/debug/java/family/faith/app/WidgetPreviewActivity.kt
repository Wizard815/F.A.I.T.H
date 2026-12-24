package family.faith.app

import android.app.Activity
import android.graphics.Bitmap
import android.graphics.Canvas
import android.os.Bundle
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import kotlin.concurrent.thread

/**
 * Debug builds only: reads GET /api/widgets from a FAITH and draws every widget
 * with the same RemoteViews the home screen gets (RemoteViews.apply checks each
 * view and call the launcher would). Also saved as files/widgets.png.
 * `adb shell am start -n family.faith.app/.WidgetPreviewActivity --es base http://10.0.2.2:8097 --es token fapp_…`
 */
class WidgetPreviewActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val density = resources.displayMetrics.density
        val column = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setPadding(24, 24, 24, 24) }
        setContentView(ScrollView(this).apply { addView(column) })
        val base = intent.getStringExtra("base").orEmpty()
        val token = intent.getStringExtra("token")
        thread {
            val widgets = try { WidgetNodes.parseList(FaithApi(base, token).widgets()).orEmpty() } catch (e: Exception) { runOnUiThread { column.addView(TextView(this).apply { text = "FAITH: ${e.message}" }) }; return@thread }
            runOnUiThread {
                for ((index, widget) in widgets.withIndex()) {
                    val frame = FrameLayout(this)
                    try { frame.addView(FaithWidgets.views(this, 9000 + index, widget.id, widget, "").apply(this, frame)) }
                    catch (error: Exception) { frame.addView(TextView(this).apply { text = "Could not draw ${widget.id}: $error" }) }
                    column.addView(frame, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, (190 * density).toInt()).apply { bottomMargin = 24 })
                }
                column.postDelayed({
                    try {
                        val bitmap = Bitmap.createBitmap(column.width, column.height, Bitmap.Config.ARGB_8888)
                        column.draw(Canvas(bitmap).apply { drawColor(0xFF808890.toInt()) })
                        java.io.File(getExternalFilesDir(null), "widgets.png").outputStream().use { bitmap.compress(Bitmap.CompressFormat.PNG, 100, it) }
                    } catch (_: Exception) { }
                }, 2500)
            }
        }
    }
}
