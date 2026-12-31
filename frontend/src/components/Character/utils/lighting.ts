import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";

const setLighting = (scene: THREE.Scene) => {
  const directionalLight = new THREE.DirectionalLight(0xc7a9ff, 0);
  directionalLight.intensity = 0;
  directionalLight.position.set(-0.47, -0.32, -1);
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0xc2a4ff, 0, 100, 3);
  pointLight.position.set(3, 12, 4);
  scene.add(pointLight);

  let envTexture: THREE.DataTexture | null = null;
  new RGBELoader()
    .setPath("/models/")
    .load(
      "char_enviorment.hdr",
      (texture) => {
        texture.mapping = THREE.EquirectangularReflectionMapping;
        envTexture = texture;
        scene.environment = texture;
        scene.environmentIntensity = 0;
        scene.environmentRotation.set(5.76, 85.85, 1);
      },
      undefined,
      () => {
        // Ignore environment load failure; directional & point lights remain active
      }
    );

  function setPointLight(screenLight: THREE.Mesh | null) {
    if (!screenLight || Array.isArray(screenLight.material)) return;
    const mat = screenLight.material as THREE.MeshStandardMaterial;
    if (mat.opacity > 0.9) {
      pointLight.intensity = mat.emissiveIntensity * 20;
    } else {
      pointLight.intensity = 0;
    }
  }

  const duration = 1.2;
  const ease = "power2.inOut";

  function turnOnLights() {
    gsap.to(scene, {
      environmentIntensity: 0.64,
      duration,
      ease,
    });
    gsap.to(directionalLight, {
      intensity: 1,
      duration,
      ease,
    });
    gsap.to(".character-rim", {
      y: "55%",
      opacity: 1,
      delay: 0.2,
      duration: 2,
    });
  }

  function dispose() {
    envTexture?.dispose();
    envTexture = null;
  }

  return { setPointLight, turnOnLights, dispose };
};

export default setLighting;
