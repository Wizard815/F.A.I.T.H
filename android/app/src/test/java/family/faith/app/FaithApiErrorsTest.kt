package family.faith.app

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Assert.fail
import org.junit.Test
import java.net.ServerSocket
import kotlin.concurrent.thread

/** Whatever answers at FAITH's address, the app gets a FaithError it can show. Anything else would close the app. */
class FaithApiErrorsTest {
    /** Answers one request with these exact bytes, then hangs up. */
    private fun answering(raw: String, use: (FaithApi) -> Unit) {
        ServerSocket(0).use { s ->
            thread(isDaemon = true) {
                try {
                    s.accept().use { c ->
                        val r = c.getInputStream().bufferedReader()
                        var len = 0
                        while (true) { val l = r.readLine() ?: break; if (l.isEmpty()) break; if (l.startsWith("Content-Length:", true)) len = l.substringAfter(":").trim().toInt() }
                        repeat(len) { r.read() }
                        c.getOutputStream().apply { write(raw.replace("\n", "\r\n").toByteArray()); flush() }
                    }
                } catch (_: Exception) { }
            }
            use(FaithApi("http://127.0.0.1:${s.localPort}", "test-key"))
        }
    }

    private fun saysSo(raw: String, word: String, call: (FaithApi) -> Unit) = answering(raw) { api ->
        try { call(api); fail("no error") } catch (e: FaithError) { assertTrue(e.message, e.message!!.contains(word)) }
    }

    @Test fun aLoginPageInFrontIsNamed() {
        val redirect = "HTTP/1.1 302 Found\nLocation: http://127.0.0.1:1/login\nContent-Length: 0\nConnection: close\n\n"
        saysSo(redirect, "login page") { it.signIn("sam", "pw", "tablet") }
        saysSo(redirect, "login page") { it.chat("hi", null, emptyList()) {} }
        saysSo(redirect, "login page") { it.board() }
    }

    @Test fun aWebPageIsNotFaith() {
        val html = "HTTP/1.1 200 OK\nContent-Type: text/html\nConnection: close\n\n<!doctype html><title>Welcome</title>"
        saysSo(html, "isn't FAITH") { it.signIn("sam", "pw", "tablet") }
        saysSo(html, "isn't FAITH") { it.inbox(0, 0) }
        saysSo(html, "isn't FAITH") { it.transcribe(ByteArray(10), "audio/mp4") }
    }

    @Test fun anAnswerCutShortIsAnError() {
        val cut = "HTTP/1.1 200 OK\nContent-Type: application/json\nTransfer-Encoding: chunked\nConnection: close\n\n100\n{\"items\":["
        saysSo(cut, "isn't answering") { it.inbox(0, 30) }
        saysSo(cut, "isn't answering") { it.speak("hello") }
        saysSo(cut.replace("application/json", "text/event-stream"), "stopped before") { it.chat("hi", null, emptyList()) {} }
    }

    @Test fun oddInboxItemsAreSkipped() {
        val (items, last) = FaithApi.parseInbox(org.json.JSONObject("""{"items":["x",{"title":"no id"},{"id":4,"text":"hi"}],"last":4}"""), 0)
        assertEquals(listOf(4L), items.map { it.id }); assertEquals(4L, last)
    }
}
