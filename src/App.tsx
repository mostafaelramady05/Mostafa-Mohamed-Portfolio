import { useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import Index from "./pages/Index";
import Intake from "./pages/Intake";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";
import { pageMeta } from "./data/metadata";

const positions = new Map<string, number>();

function PageNavigation() {
  const { pathname, hash, key } = useLocation();
  const navigation = useNavigationType();

  useLayoutEffect(() => {
    const meta = pageMeta(pathname);
    document.title = meta.title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", meta.url);
    for (const [selector, value] of Object.entries(meta.tags)) {
      document.querySelector(`meta[name="${selector}"], meta[property="${selector}"]`)?.setAttribute("content", value);
    }

    const target = document.getElementById(hash.slice(1));
    const previous = navigation === "POP" ? positions.get(key) : undefined;
    if (previous !== undefined) {
      window.scrollTo({ top: previous, behavior: "instant" });
    } else if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start", behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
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
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
