import * as THREE from "three";
import gsap from "gsap";

let intensityInterval: ReturnType<typeof setInterval> | null = null;
let charTimelines: gsap.core.Timeline[] = [];
let allTimelines: gsap.core.Timeline[] = [];

export function cleanupTimelines() {
  if (intensityInterval) {
    clearInterval(intensityInterval);
    intensityInterval = null;
  }
  charTimelines.forEach((tl) => {
    tl.scrollTrigger?.kill();
    tl.kill();
  });
  charTimelines = [];
  allTimelines.forEach((tl) => {
    tl.scrollTrigger?.kill();
    tl.kill();
  });
  allTimelines = [];
}

export function setCharTimeline(
  character: THREE.Object3D<THREE.Object3DEventMap> | null,
  camera: THREE.PerspectiveCamera
) {
  charTimelines.forEach((tl) => {
    tl.scrollTrigger?.kill();
    tl.kill();
  });
  charTimelines = [];

  let intensity = 0;
  if (intensityInterval) {
    clearInterval(intensityInterval);
  }
  intensityInterval = setInterval(() => {
    intensity = Math.random();
  }, 200);

  const tl1 = gsap.timeline({
    scrollTrigger: {
      trigger: ".landing-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-section",
      start: "center 35%",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const tl3 = gsap.timeline({
    scrollTrigger: {
      trigger: ".whatIDO",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  charTimelines.push(tl1, tl2, tl3);

  let screenLight: THREE.Mesh | null = null;
  let monitor: THREE.Mesh | null = null;

  character?.children.forEach((object) => {
    if (object.name === "Plane004") {
      object.children.forEach((child) => {
        if (child instanceof THREE.Mesh && !Array.isArray(child.material)) {
          child.material.transparent = true;
          child.material.opacity = 0;
          if (child.material.name === "Material.027") {
            monitor = child;
            if ("color" in child.material) {
              (child.material as THREE.MeshStandardMaterial).color.set("#FFFFFF");
            }
          }
        }
      });
    }
    if (
      object.name === "screenlight" &&
      object instanceof THREE.Mesh &&
      !Array.isArray(object.material)
    ) {
      const mat = object.material as THREE.MeshStandardMaterial;
      mat.transparent = true;
      mat.opacity = 0;
      mat.emissive.set("#C8BFFF");
      const pulseTl = gsap
        .timeline({ repeat: -1, repeatRefresh: true })
        .to(mat, {
          emissiveIntensity: () => intensity * 8,
          duration: () => Math.random() * 0.6,
          delay: () => Math.random() * 0.1,
        });
      charTimelines.push(pulseTl);
      screenLight = object;
    }
  });

  const neckBone = character?.getObjectByName("spine005");
  if (window.innerWidth > 1024 && character) {
    tl1
      .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
      .to(camera.position, { z: 22 }, 0)
      .fromTo(".character-model", { x: 0 }, { x: "-28%", duration: 1 }, 0)
      .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
      .to(".landing-container", { y: "40%", duration: 0.8 }, 0)
      .fromTo(
        ".about-me",
        { y: "-15%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 0.8 },
        0.2
      );

    tl2
      .to(".about-section", { y: "10%", duration: 3 }, 0)
      .to(".about-section", { opacity: 0, delay: 0.4, duration: 1.6 }, 0)
      .to(
        camera.position,
        { z: 75, y: 8.4, duration: 5.8, delay: 2.2, ease: "power3.inOut" },
        0
      )
      .fromTo(
        ".character-model",
        { pointerEvents: "inherit" },
        { pointerEvents: "none", x: "-12%", delay: 2.2, duration: 4.8 },
        0
      )
      .to(character.rotation, { y: 0.92, x: 0.12, delay: 2.6, duration: 3 }, 0);

    if (neckBone) {
      tl2.to(neckBone.rotation, { x: 0.6, delay: 2.2, duration: 3 }, 0);
    }
    if (monitor) {
      const monitorMesh = monitor as THREE.Mesh;
      if (!Array.isArray(monitorMesh.material)) {
        tl2.to(monitorMesh.material, { opacity: 1, duration: 0.8, delay: 3.0 }, 0);
      }
      tl2.fromTo(
        monitorMesh.position,
        { y: -10, z: 2 },
        { y: 0, z: 0, delay: 2.2, duration: 2.8 },
        0
      );
    }
    if (screenLight) {
      const screenMesh = screenLight as THREE.Mesh;
      if (!Array.isArray(screenMesh.material)) {
        tl2.to(screenMesh.material, { opacity: 1, duration: 0.8, delay: 4.2 }, 0);
      }
    }

    tl2
      .fromTo(
        ".what-box-in",
        { opacity: 0, pointerEvents: "none" },
        { opacity: 1, pointerEvents: "auto", duration: 1.2, delay: 1.8 },
        0
      )
      .fromTo(
        ".character-rim",
        { opacity: 1, scaleX: 1.4 },
        { opacity: 0, scale: 0, y: "-70%", duration: 5, delay: 2 },
        0.3
      );

    tl3
      .fromTo(
        ".character-model",
        { y: "0%" },
        { y: "-100%", duration: 4, ease: "none", delay: 1 },
        0
      )
      .to(character.rotation, { x: -0.04, duration: 2, delay: 1 }, 0);
  }
}

export function setAllTimeline() {
  allTimelines.forEach((tl) => {
    tl.scrollTrigger?.kill();
    tl.kill();
  });
  allTimelines = [];

  const careerTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".career-info",
      start: "top 65%",
      end: "bottom 55%",
      scrub: 1,
      invalidateOnRefresh: true,
    },
  });
  allTimelines.push(careerTimeline);

  careerTimeline
    .fromTo(
      ".career-timeline",
      { maxHeight: "0%" },
      { maxHeight: "100%", duration: 1, ease: "none" },
      0
    )
    .fromTo(
      ".career-timeline",
      { opacity: 0 },
      { opacity: 1, duration: 0.2 },
      0
    )
    .fromTo(
      ".career-dot",
      { animationIterationCount: "infinite" },
      {
        animationIterationCount: "1",
        delay: 0.3,
        duration: 0.1,
      },
      0
    );

  gsap.set(".career-info-box", { opacity: 1, clearProps: "transform" });
}
