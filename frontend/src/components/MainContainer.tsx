import { lazy, Suspense, useEffect, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import TechStackNew from "./TechStackNew";
import CallToAction from "./CallToAction";
import setSplitText, { cleanupSplitText } from "./utils/splitText";
import { cleanupTimelines } from "./utils/GsapScroll";

const CharacterModel = lazy(() => import("./Character"));

const MainContainer = () => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    () => window.innerWidth > 1024
  );

  useEffect(() => {
    setSplitText();

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    let lastWidth = window.innerWidth;

    const resizeHandler = () => {
      const nextWidth = window.innerWidth;
      setIsDesktopView(nextWidth > 1024);

      if (Math.abs(nextWidth - lastWidth) < 2) return;
      lastWidth = nextWidth;

      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setSplitText();
      }, 150);
    };

    window.addEventListener("resize", resizeHandler);
    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", resizeHandler);
      cleanupSplitText();
      cleanupTimelines();
    };
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && (
        <Suspense fallback={null}>
          <CharacterModel />
        </Suspense>
      )}
      <div className="container-main">
        <Landing />
        <About />
        <WhatIDo />
        <Career />
        <Work />
        <TechStackNew />
        <CallToAction />
        <Contact />
      </div>
    </div>
  );
};

export default MainContainer;
