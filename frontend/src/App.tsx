import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./App.css";
import MainContainer from "./components/MainContainer";
import { LoadingProvider } from "./context/LoadingProvider";

const MyWorks = lazy(() => import("./pages/MyWorks"));
const Play = lazy(() => import("./pages/Play"));

// Scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }, [pathname]);

  return null;
}

const PageLoader = () => (
  <div
    style={{
      minHeight: "100vh",
      backgroundColor: "#0b080c",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#c2a4ff",
    }}
  >
    Loading...
  </div>
);

function NotFound() {
  useEffect(() => {
    document.body.style.overflowY = "auto";
    return () => {
      document.body.style.overflowY = "";
    };
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0b080c",
        color: "#eae5ec",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "24px",
        gap: "16px",
      }}
    >
      <p style={{ margin: 0, fontSize: "13px", letterSpacing: "2px", color: "#c2a4ff" }}>
        404 · PAGE NOT FOUND
      </p>
      <h1 style={{ margin: 0, fontSize: "clamp(28px, 4vw, 44px)" }}>
        This route doesn&apos;t exist.
      </h1>
      <p style={{ margin: 0, color: "rgba(255,255,255,0.7)", maxWidth: "420px" }}>
        Head back to the portfolio home, browse all projects, or play chess with the AI persona.
      </p>
      <div style={{ display: "flex", gap: "12px", marginTop: "8px", flexWrap: "wrap", justifyContent: "center" }}>
        <Link
          to="/"
          style={{
            padding: "10px 22px",
            borderRadius: "24px",
            background: "#c2a4ff",
            color: "#0b080c",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          ← Back to Home
        </Link>
        <Link
          to="/myworks"
          style={{
            padding: "10px 22px",
            borderRadius: "24px",
            border: "1px solid rgba(194,164,255,0.4)",
            color: "#c2a4ff",
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          View Works
        </Link>
      </div>
    </div>
  );
}

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <LoadingProvider>
              <MainContainer />
            </LoadingProvider>
          }
        />
        <Route
          path="/myworks"
          element={
            <Suspense fallback={<PageLoader />}>
              <MyWorks />
            </Suspense>
          }
        />
        <Route
          path="/play"
          element={
            <Suspense fallback={<PageLoader />}>
              <Play />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  );
};

export default App;
