import { useEffect, useRef } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingContext";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../../utils/loadingProgress";
import { setCharTimeline, setAllTimeline, cleanupTimelines } from "../utils/GsapScroll";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const { setLoading } = useLoading();

  useEffect(() => {
    if (!canvasDiv.current) return;

    let isDisposed = false;
    const containerEl = canvasDiv.current;

    const existingCanvases = containerEl.querySelectorAll("canvas");
    existingCanvases.forEach((c) => c.remove());

    const rect = containerEl.getBoundingClientRect();
    const container = {
      width: rect.width || window.innerWidth,
      height: rect.height || window.innerHeight,
    };
    const aspect = container.width / container.height;
    const scene = new THREE.Scene();

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: window.devicePixelRatio < 2,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.width, container.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    containerEl.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 0.95;
    camera.updateProjectionMatrix();

    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Mesh | null = null;
    let mixer: THREE.AnimationMixer | null = null;
    let loadedCharacter: THREE.Object3D | null = null;
    let rafId = 0;
    let hasFinishedLoading = false;
    let introTimer: ReturnType<typeof setTimeout> | undefined;
    let cleanupHover: (() => void) | undefined;

    const clock = new THREE.Clock();

    const light = setLighting(scene);
    const progress = setProgress((value) => {
      if (!isDisposed) {
        setLoading(value);
      }
    });
    const { loadCharacter } = setCharacter();

    const onResize = () => {
      if (!isDisposed && loadedCharacter) {
        handleResize(renderer, camera, canvasDiv, loadedCharacter);
      }
    };

    const maxWaitTimer = setTimeout(() => {
      if (!isDisposed && !hasFinishedLoading) {
        hasFinishedLoading = true;
        progress.loaded().then(() => {
          if (!isDisposed) {
            light.turnOnLights();
          }
        });
      }
    }, 1200);

    loadCharacter()
      .then((gltf) => {
        clearTimeout(maxWaitTimer);
        if (isDisposed || !gltf) return;

        const animations = setAnimations(gltf);
        if (hoverDivRef.current) {
          cleanupHover = animations.hover(gltf, hoverDivRef.current);
        }
        mixer = animations.mixer;
        loadedCharacter = gltf.scene;
        scene.add(loadedCharacter);
        try {
          renderer.compile(loadedCharacter, camera, scene);
        } catch {
          // Ignore synchronous shader pre-compile warning if any
        }
        headBone = loadedCharacter.getObjectByName("spine006") || null;
        const foundLight = loadedCharacter.getObjectByName("screenlight");
        screenLight = foundLight instanceof THREE.Mesh ? foundLight : null;

        setCharTimeline(loadedCharacter, camera);
        setAllTimeline();

        if (!hasFinishedLoading) {
          hasFinishedLoading = true;
          progress.loaded().then(() => {
            if (isDisposed) return;
            introTimer = setTimeout(() => {
              if (isDisposed) return;
              light.turnOnLights();
              animations.startIntro();
            }, 50);
          });
        } else {
          light.turnOnLights();
          animations.startIntro();
        }
        window.addEventListener("resize", onResize);
      })
      .catch(() => {
        clearTimeout(maxWaitTimer);
        if (!isDisposed && !hasFinishedLoading) {
          hasFinishedLoading = true;
          progress.clear();
        }
      });

    let mouse = { x: 0, y: 0 };
    let interpolation = { x: 0.1, y: 0.2 };

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => (mouse = { x, y }));
    };

    const onTouchMove = (e: TouchEvent) => {
      handleTouchMove(e, (x, y) => (mouse = { x, y }));
    };

    let debounce: ReturnType<typeof setTimeout> | undefined;
    let touchTargetEl: HTMLElement | null = null;
    const onTouchStart = (event: TouchEvent) => {
      touchTargetEl = event.target as HTMLElement;
      debounce = setTimeout(() => {
        touchTargetEl?.addEventListener("touchmove", onTouchMove);
      }, 200);
    };

    const onTouchEnd = () => {
      touchTargetEl?.removeEventListener("touchmove", onTouchMove);
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse = { x, y };
        interpolation = { x: interpolationX, y: interpolationY };
      });
    };

    document.addEventListener("mousemove", onMouseMove);
    const landingDiv = document.getElementById("landingDiv");
    if (landingDiv) {
      landingDiv.addEventListener("touchstart", onTouchStart);
      landingDiv.addEventListener("touchend", onTouchEnd);
    }

    const animate = () => {
      if (isDisposed) return;
      rafId = requestAnimationFrame(animate);
      if (headBone) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
        light.setPointLight(screenLight);
      }
      const delta = clock.getDelta();
      if (mixer) {
        mixer.update(delta);
      }
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      isDisposed = true;
      progress.destroy();
      cleanupTimelines();
      if (cleanupHover) cleanupHover();
      cancelAnimationFrame(rafId);
      clearTimeout(debounce);
      clearTimeout(maxWaitTimer);
      clearTimeout(introTimer);
      touchTargetEl?.removeEventListener("touchmove", onTouchMove);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      light.dispose();
      scene.clear();
      renderer.dispose();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mousemove", onMouseMove);
      if (renderer.domElement.parentNode === containerEl) {
        containerEl.removeChild(renderer.domElement);
      }
      if (landingDiv) {
        landingDiv.removeEventListener("touchstart", onTouchStart);
        landingDiv.removeEventListener("touchend", onTouchEnd);
      }
    };
  }, [setLoading]);

  return (
    <div className="character-container">
      <div className="character-model" ref={canvasDiv}>
        <div className="character-rim"></div>
        <div className="character-hover" ref={hoverDivRef}></div>
      </div>
    </div>
  );
};

export default Scene;
