package family.faith.app

import org.json.JSONArray
import org.json.JSONObject

/**
 * FAITH's home screen widgets (docs/widgets.md): what GET /api/widgets sends.
 * Hermes Studio designs a widget as a layout of listed pieces; FAITH fills it
 * from your own board and sends plain values. This is a trimmed copy of Studio
 * Own's Widgets.kt: the same pieces, read again here. No Android classes, so
 * it is unit tested on the JVM.
 */
object WidgetNodes {
    const val PATH = "/api/widgets"
    val NODE_TYPES = setOf("column", "row", "stack", "text", "icon", "chip", "progress", "spark", "list", "button", "timer", "spacer", "divider")
    /** Screens a widget may open; anything else is dropped. */
    val SCREENS = setOf("/chat", "/board", "/projects")
    const val MAX_NODES = 80
    const val MAX_DEPTH = 7
    private val nodeId = Regex("^0(\\.\\d{1,2}){0,6}$")
    private val widgetId = Regex("^[a-z0-9][a-z0-9-]{0,39}$")
    val TEXT_SP = mapOf("xs" to 11f, "s" to 13f, "m" to 15f, "l" to 19f, "xl" to 26f, "xxl" to 38f)
    val NODE_COLORS: Map<String, Int> = mapOf<String, Long>(
        "auto" to 0xFFFFFFFF, "muted" to 0xFFC9D1D9, "white" to 0xFFFFFFFF, "black" to 0xFF111111, "green" to 0xFF4ADE80,
        "red" to 0xFFF87171, "amber" to 0xFFFBBF24, "blue" to 0xFF60A5FA, "purple" to 0xFFC084FC, "teal" to 0xFF2DD4BF,
        "pink" to 0xFFF472B6, "glass" to 0x33FFFFFF,
    ).mapValues { it.value.toInt() }
    /** The card colours (Studio's WIDGET_COLORS). */
    val CARD_COLORS: Map<String, Int> = mapOf<String, Long>(
        "green" to 0xFF1F4D33, "blue" to 0xFF1E3A78, "red" to 0xFF4A1A24, "olive" to 0xFF2A3D1C,
        "purple" to 0xFF3B2A63, "slate" to 0xFF26313D, "amber" to 0xFF6B4310, "teal" to 0xFF134E4A,
    ).mapValues { it.value.toInt() }
    private val ICONS = mapOf(
        "calendar" to "📅", "drop" to "💧", "bag" to "🛍️", "clock" to "⏰", "check" to "✅", "star" to "⭐",
        "note" to "📝", "bolt" to "⚡", "home" to "🏠", "heart" to "❤️", "pill" to "💊", "dumbbell" to "🏋️",
    )

    fun glyph(icon: String): String = ICONS[icon] ?: "⭐"

    data class Item(val title: String)

    data class Node(
        val id: String,
        val type: String,
        val text: String = "",
        val size: Float? = null,
        val bold: Boolean = false,
        val color: Int? = null,
        val bg: Int? = null,
        val align: String = "start",
        val gap: Int = 0,
        val pad: Int? = null,
        val lines: Int = 0,
        val icon: String = "",
        val progress: Int = 0,
        val points: List<Float> = emptyList(),
        val items: List<Item> = emptyList(),
        val at: Long = 0,
        val tap: Boolean = false,
        /** A FAITH screen to open: one of [SCREENS]. */
        val open: String = "",
        /** Text to start a chat with (you press Send). */
        val chat: String = "",
        val children: List<Node> = emptyList(),
    )

    data class Widget(val id: String, val title: String, val color: Int, val icon: String, val root: Node?, val error: String)

    private fun line(value: String, max: Int): String = value.replace(Regex("[\\u0000-\\u001f\\u007f]"), " ").trim().take(max)

    /** `{"widgets":[…]}`; bad entries are skipped. Null when it is not that shape. */
    fun parseList(body: String?): List<Widget>? {
        val array = try { JSONObject(body ?: return null).optJSONArray("widgets") } catch (_: Exception) { null } ?: return null
        return (0 until minOf(array.length(), 30)).mapNotNull { array.optJSONObject(it)?.let(::parseWidget) }
    }

    fun parseWidget(json: JSONObject): Widget? {
        val id = json.optString("id")
        if (!widgetId.matches(id)) return null
        val root = json.optJSONObject("view")?.optJSONObject("root")?.let { parseNode(it, 0, intArrayOf(MAX_NODES)) }
        return Widget(id, line(json.optString("title"), 40).ifEmpty { "FAITH" }, CARD_COLORS[json.optString("color")] ?: CARD_COLORS.getValue("blue"),
            json.optString("icon"), root, line(json.optString("error"), 160))
    }

    /** One piece. Unknown types, bad ids and anything past [MAX_NODES] or [MAX_DEPTH] are dropped; numbers kept in range. */
    fun parseNode(json: JSONObject, depth: Int, budget: IntArray): Node? {
        val id = json.optString("id")
        val type = json.optString("type")
        if (depth >= MAX_DEPTH || budget[0] <= 0 || !nodeId.matches(id) || type !in NODE_TYPES) return null
        budget[0]--
        val kids = json.optJSONArray("children")
        val children = if (kids == null || type !in setOf("column", "row", "stack")) emptyList()
        else (0 until minOf(kids.length(), 12)).mapNotNull { kids.optJSONObject(it)?.let { kid -> parseNode(kid, depth + 1, budget) } }
        val rawItems = json.optJSONArray("items")
        val items = if (rawItems == null) emptyList() else (0 until minOf(rawItems.length(), 8)).mapNotNull { rawItems.optJSONObject(it)?.let { i -> Item(line(i.optString("title"), 60)) } }
        val rawPoints: JSONArray? = json.optJSONArray("points")
        val points = if (rawPoints == null) emptyList() else (0 until minOf(rawPoints.length(), 40)).mapNotNull { rawPoints.optDouble(it).takeIf { v -> v.isFinite() }?.toFloat() }
        return Node(
            id = id, type = type,
            text = line(json.optString("text"), 200),
            size = TEXT_SP[json.optString("size")],
            bold = json.optBoolean("bold"),
            color = NODE_COLORS[json.optString("color")],
            bg = NODE_COLORS[json.optString("bg")],
            align = json.optString("align").takeIf { it in setOf("start", "center", "end") } ?: "start",
            gap = json.optInt("gap").coerceIn(0, 24),
            pad = if (json.has("pad")) json.optInt("pad").coerceIn(0, 24) else null,
            lines = json.optInt("lines").coerceIn(0, 6),
            icon = json.optString("icon").take(16),
            progress = json.optInt("progress").coerceIn(0, 1000),
            points = points, items = items,
            at = json.optLong("at").coerceAtLeast(0),
            tap = json.optBoolean("tap"),
            open = json.optString("open").takeIf { it in SCREENS }.orEmpty(),
            chat = line(json.optString("chat"), 400),
            children = children,
        )
    }

    /** The tab a screen opens: Ask 0, Board 1, Projects 2. */
    fun tabOf(screen: String?): Int? = when (screen) { "/chat" -> 0; "/board" -> 1; "/projects" -> 2; else -> null }

    fun timerFormat(text: String): String = (if (text.isBlank()) "" else text.replace("%", "%%") + " ") + "%s"

    /** y from 0 (top) to 1 (bottom) for each point, flat when they are all the same. */
    fun sparkline(points: List<Float>): List<Float> {
        if (points.isEmpty()) return emptyList()
        val low = points.min(); val high = points.max()
        return if (high - low < 1e-6f) points.map { 0.5f } else points.map { 1f - (it - low) / (high - low) }
    }

    fun countdown(at: Long, now: Long): String {
        val minutes = ((at - now) / 60_000L).coerceAtLeast(0)
        return when {
            minutes < 1 -> "Now"
            minutes < 60 -> "In $minutes min"
            minutes < 48 * 60 -> "In ${minutes / 60} h ${minutes % 60} min"
            else -> "In ${minutes / (24 * 60)} days"
        }
    }

    fun encodeLinks(links: Map<Int, String>): String = links.entries.filter { widgetId.matches(it.value) }.joinToString(",") { "${it.key}=${it.value}" }

    fun decodeLinks(value: String?): Map<Int, String> = value.orEmpty().split(',').mapNotNull { pair ->
        val parts = pair.split('=')
        val key = parts.getOrNull(0)?.toIntOrNull(); val id = parts.getOrNull(1)
        if (key == null || id == null || !widgetId.matches(id)) null else key to id
    }.toMap()
}
