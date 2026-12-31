import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { decryptFile } from "./decrypt";

const setCharacter = () => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  dracoLoader.preload();
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (): Promise<GLTF | null> => {
    try {
      const encryptedBlob = await decryptFile(
        "/models/character.enc",
        "Character3D#@"
      );
      const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

      try {
        const gltf = await loader.loadAsync(blobUrl);
        const character = gltf.scene;
        character.traverse((child: THREE.Object3D) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = false;
            child.receiveShadow = false;
            child.frustumCulled = true;
            if (child.material && !Array.isArray(child.material)) {
              (child.material as THREE.ShaderMaterial).precision = "mediump";
            }
          }
        });
        const footR = character.getObjectByName("footR");
        const footL = character.getObjectByName("footL");
        if (footR) footR.position.y = 3.36;
        if (footL) footL.position.y = 3.36;
        return gltf;
      } finally {
        URL.revokeObjectURL(blobUrl);
        dracoLoader.dispose();
      }
    } catch (err) {
      dracoLoader.dispose();
      throw err;
    }
  };

  return { loadCharacter };
};

export default setCharacter;
