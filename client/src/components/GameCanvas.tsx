/**
 * فلسفة التصميم: Canvas خلفي هادئ للعبة المجال والمدى؛ لا ينافس النص العربي
 * ويضمن أن التفاعل الأساسي يبقى في بطاقة الأسئلة الواضحة فوقه.
 */
import { useEffect, useRef } from "react";
import { Engine } from "@babylonjs/core/Engines/engine";
import { createGameScene } from "@/game/domainRangeScene";

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const initialized = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || initialized.current) return;
    initialized.current = true;
    const engine = new Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true });
    let disposed = false;
    let disposeScene: (() => void) | undefined;

    createGameScene(engine, canvas).then((handle) => {
      if (disposed) { handle.dispose(); return; }
      disposeScene = handle.dispose;
      engine.runRenderLoop(() => handle.scene.render());
    });
    const resize = () => engine.resize();
    window.addEventListener("resize", resize);
    return () => {
      disposed = true;
      window.removeEventListener("resize", resize);
      engine.stopRenderLoop();
      disposeScene?.();
      engine.dispose();
      initialized.current = false;
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 h-full w-full" />;
}
