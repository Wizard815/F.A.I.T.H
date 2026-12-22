import { createRoot } from "react-dom/client";
import "./index.css";

// Two pages on one address: the family app (Ask, Board, Projects, Inbox, the same screens as
// the desktop app) at /, and the admin console at /admin, for admins only (FAITH checks the
// role on every admin call; the page only decides what to show).
const root = createRoot(document.getElementById("root")!);
export const isAdminPath = (path: string) => path === "/admin" || path.startsWith("/admin/");

if (isAdminPath(location.pathname)) {
  import("./App").then(({ App }) => root.render(<App />));
} else {
  // The desktop page reads window.faith when it loads, so the bridge goes in first.
  import("./family/bridge").then(({ webBridge }) => { window.faith = webBridge(); return import("@desktop/renderer/App"); })
    .then(({ App }) => root.render(<App />));
}
