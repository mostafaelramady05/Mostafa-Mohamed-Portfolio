import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import Index from "./pages/Index";
import Intake from "./pages/Intake";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";
import { pageMeta } from "./data/metadata";
import { reportNodesPath } from "./data/projects";

const ReportWorkflow = lazy(() => import("./pages/ReportWorkflow"));

const positions = new Map<string, number>();

function PageNavigation() {
  const { pathname, hash, key } = useLocation();
  const navigation = useNavigationType();
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    const meta = pageMeta(pathname);
    document.title = meta.title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", meta.url);
    for (const [selector, value] of Object.entries(meta.tags)) {
      document.querySelector(`meta[name="${selector}"], meta[property="${selector}"]`)?.setAttribute("content", value);
    }

    const target = document.getElementById(hash.slice(1));
    const previous = navigation === "POP" ? positions.get(key) : undefined;
    const withinPage = previousPath.current === pathname && navigation !== "POP";
    const behavior = withinPage && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "smooth" : "instant";
    previousPath.current = pathname;
    if (previous !== undefined) {
      window.scrollTo({ top: previous, behavior: "instant" });
    } else if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start", behavior });
    } else {
      window.scrollTo({ top: 0, behavior });
      document.getElementById("main")?.focus({ preventScroll: true });
    }

    return () => {
      positions.set(key, window.scrollY);
    };
  }, [pathname, hash, key, navigation]);

  return null;
}

const App = () => (
  <BrowserRouter>
    <a href="#main" className="skip-link">Skip to content</a>
    <PageNavigation />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/intake" element={<Intake />} />
      <Route path="/projects/:slug" element={<ProjectDetail />} />
      <Route path={reportNodesPath} element={
        <Suspense fallback={<p className="p-6" role="status">Loading workflow…</p>}>
          <ReportWorkflow />
        </Suspense>
      } />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
