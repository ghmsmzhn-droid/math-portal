/**
 * فلسفة التصميم: خلفية لعبة «تحدي المجال والمدى» تستخدم شبكة مفكرة رياضيات
 * هادئة داخل Babylon، بينما تبقى أسئلة اللعبة قابلة للقراءة فوقها في React.
 */
import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { FreeCamera } from "@babylonjs/core/Cameras/freeCamera";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { Color4, Color3 } from "@babylonjs/core/Maths/math.color";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";

export type GameHandle = { scene: Scene; dispose: () => void };

export async function createGameScene(engine: Engine, canvas: HTMLCanvasElement): Promise<GameHandle> {
  const scene = new Scene(engine);
  scene.clearColor = new Color4(0.992, 0.985, 0.965, 1);
  const camera = new FreeCamera("domain-range-camera", new Vector3(0, 0, -10), scene);
  camera.setTarget(Vector3.Zero());
  camera.mode = FreeCamera.ORTHOGRAPHIC_CAMERA;
  camera.orthoLeft = -8;
  camera.orthoRight = 8;
  camera.orthoTop = 4.5;
  camera.orthoBottom = -4.5;
  camera.attachControl(canvas, false);

  const gridMaterial = new StandardMaterial("grid-material", scene);
  gridMaterial.emissiveColor = new Color3(0.17, 0.29, 0.42);
  gridMaterial.alpha = 0.045;
  for (let x = -8; x <= 8; x += 1) {
    const line = MeshBuilder.CreateLines(`vertical-${x}`, { points: [new Vector3(x, -4.5, 0), new Vector3(x, 4.5, 0)] }, scene);
    line.color = new Color3(0.18, 0.31, 0.45);
    line.alpha = 0.11;
  }
  for (let y = -4; y <= 4; y += 1) {
    const line = MeshBuilder.CreateLines(`horizontal-${y}`, { points: [new Vector3(-8, y, 0), new Vector3(8, y, 0)] }, scene);
    line.color = new Color3(0.18, 0.31, 0.45);
    line.alpha = 0.11;
  }

  const arc = MeshBuilder.CreateTorus("math-orbit", { diameter: 6.5, thickness: 0.028, tessellation: 64 }, scene);
  arc.rotation.z = Math.PI / 7;
  const arcMaterial = new StandardMaterial("arc-material", scene);
  arcMaterial.emissiveColor = new Color3(0.9, 0.45, 0.12);
  arcMaterial.alpha = 0.18;
  arc.material = arcMaterial;

  return { scene, dispose: () => scene.dispose() };
}
