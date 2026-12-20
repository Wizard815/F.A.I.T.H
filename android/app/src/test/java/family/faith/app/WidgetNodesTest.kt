package family.faith.app

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

/** What GET /api/widgets sends, read again on the phone (docs/widgets.md). */
class WidgetNodesTest {
    private val body = """{"widgets":[
      {"id":"my-day","title":"My day","color":"teal","icon":"home","error":"",
       "view":{"kind":"custom","root":{"id":"0","type":"column","children":[
         {"id":"0.0","type":"text","text":"Sam","size":"l","bold":true,"color":"muted"},
         {"id":"0.1","type":"list","items":[{"id":"f0","title":"Garden shed"}],"checkable":false},
         {"id":"0.2","type":"button","text":"Projects","tap":true,"open":"/projects"},
         {"id":"0.3","type":"button","text":"Sneaky","tap":true,"open":"/admin/people"},
         {"id":"0.4","type":"button","text":"Ask","tap":true,"chat":"What's on today?"},
         {"id":"0.5","type":"script","text":"no"},
         {"id":"bad","type":"text","text":"no"}
       ]}}},
      {"id":"Bad Id","title":"x","view":{}}
    ]}"""

    @Test fun readsOnlyListedPiecesAndScreens() {
        val list = WidgetNodes.parseList(body)!!
        assertEquals(listOf("my-day"), list.map { it.id })
        val w = list[0]
        assertEquals(WidgetNodes.CARD_COLORS["teal"], w.color)
        val kids = w.root!!.children
        assertEquals(listOf("0.0", "0.1", "0.2", "0.3", "0.4"), kids.map { it.id })
        assertEquals(19f, kids[0].size)
        assertEquals("Garden shed", kids[1].items[0].title)
        assertEquals("/projects", kids[2].open)
        assertEquals("", kids[3].open)
        assertEquals("What's on today?", kids[4].chat)
    }

    @Test fun screensMapToTabs() {
        assertEquals(0, WidgetNodes.tabOf("/chat"))
        assertEquals(2, WidgetNodes.tabOf("/projects"))
        assertNull(WidgetNodes.tabOf("/admin"))
    }

    @Test fun linksSkipBadIds() {
        val links = WidgetNodes.decodeLinks(WidgetNodes.encodeLinks(mapOf(3 to "my-day", 4 to "Bad Id")))
        assertEquals(mapOf(3 to "my-day"), links)
        assertTrue(WidgetNodes.parseList("not json") == null)
    }
}
