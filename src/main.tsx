import { createRoot } from "react-dom/client";
import { useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Dashboard } from "./pages/Dashboard";
import { Reader } from "./pages/Reader";
import { Review } from "./pages/Review";
import "./app.css";

const OFFSET = 30;

function depth(path: string) {
  return path === "/" ? 0 : path.split("/").length - 1;
}

function ViewByQuery() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const page = params.get("page");

  if (page === "read") return <Reader />;
  if (page === "review") return <Review />;
  return <Dashboard />;
}

function AnimatedRoutes() {
  const location = useLocation();
  const prevPath = useRef(`${location.pathname}${location.search}`);
  const forward = depth(location.pathname) >= depth(prevPath.current.split("?")[0]);
  prevPath.current = `${location.pathname}${location.search}`;

  return (
    <AnimatePresence mode="wait" custom={forward} onExitComplete={() => window.scrollTo(0, 0)}>
      <motion.div
        key={`${location.pathname}${location.search}`}
        custom={forward}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={{
          initial: (fwd: boolean) => ({ opacity: 0, x: fwd ? OFFSET : -OFFSET }),
          animate: { opacity: 1, x: 0 },
          exit: (fwd: boolean) => ({ opacity: 0, x: fwd ? -OFFSET : OFFSET }),
        }}
        transition={{ duration: 0.2 }}
        className="flex-1 min-h-screen"
      >
        <Routes location={location}>
          <Route path="/" element={<ViewByQuery />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <AnimatedRoutes />
      <footer className="max-w-2xl mx-auto py-4 text-center text-xs text-zinc-700">
        Made with <span className="text-zinc-600">♥</span> by <a href="https://kyletan.com" className="text-zinc-600 no-underline">Kyle Tan</a>
      </footer>
    </div>
  );
}

// BrowserRouter basename must match the app root under GitHub Pages,
// e.g. /learn-english-for-vietnamese. Links remain relative to that root via
// `/?page=...`, so we do not append the repo prefix twice.
const basename = new URL(".", document.baseURI).pathname.replace(/\/+$/, "") || "/";

document.fonts.ready.then(() => {
  createRoot(document.getElementById("app")!).render(
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  );
});
