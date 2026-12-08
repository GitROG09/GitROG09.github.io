import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { MathUtils, type Group } from "three";

gsap.registerPlugin(ScrollTrigger);

type Theme = "dark" | "light";
type SceneProps = { theme: Theme; reducedMotion: boolean; pathname: string };

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.warn("The decorative 3D scene could not be displayed.", error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function RendererGuard({ onLost }: { onLost: () => void }) {
  const gl = useThree((state) => state.gl);
  useEffect(() => {
    const handleLost = () => {
      console.warn("The decorative 3D scene lost its WebGL context.");
      onLost();
    };
    gl.domElement.addEventListener("webglcontextlost", handleLost);
    return () => gl.domElement.removeEventListener("webglcontextlost", handleLost);
  }, [gl, onLost]);
  return null;
}

function Sculpture({ theme, reducedMotion, pathname }: SceneProps) {
  const group = useRef<Group>(null);
  const motion = useRef({ progress: 0, points: [0, 0.25, 0.6, 1] });
  const pointer = useRef({ x: 0, y: 0 });
  const mobile = useThree((state) => state.size.width < 701);

  useEffect(() => {
    if (reducedMotion) return;
    const measure = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const point = (id: string, fallback: number) => {
        const element = document.getElementById(id);
        return element ? MathUtils.clamp((element.getBoundingClientRect().top + window.scrollY) / max, 0, 1) : fallback;
      };
      motion.current.points = [0, point("work", 0.25), point("about", 0.6), point("contact", 1)];
    };
    measure();
    const trigger = ScrollTrigger.create({
      start: 0,
      end: () => ScrollTrigger.maxScroll(window),
      onRefresh: measure,
      onUpdate: (self) => { motion.current.progress = self.progress; },
    });
    let frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    const observer = new ResizeObserver(() => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    observer.observe(document.documentElement);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      trigger.kill();
    };
  }, [pathname, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || mobile) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.current.x = event.clientX / window.innerWidth - 0.5;
      pointer.current.y = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mobile, reducedMotion]);

  useFrame(({ camera }, delta) => {
    if (!group.current || reducedMotion) return;
    const { progress, points } = motion.current;
    const states = [
      { x: 2, y: 0.8, z: 7.6, depth: 0, rotation: 0.1, cameraTilt: 0 },
      { x: -1.35, y: -0.3, z: 8.5, depth: -0.5, rotation: 0.65, cameraTilt: 0.035 },
      { x: 1.3, y: 0.25, z: 7.1, depth: 0.2, rotation: 1.15, cameraTilt: -0.03 },
      { x: 0.5, y: -0.2, z: 8.2, depth: -0.3, rotation: 1.65, cameraTilt: 0.02 },
    ];
    let index = 0;
    while (index < 2 && progress > points[index + 1]) index++;
    const amount = MathUtils.clamp((progress - points[index]) / Math.max(0.001, points[index + 1] - points[index]), 0, 1);
    const a = states[index];
    const b = states[index + 1];
    const damping = 1 - Math.exp(-3 * Math.min(delta, 0.1));
    const x = mobile ? 0.8 : MathUtils.lerp(a.x, b.x, amount);
    group.current.position.x = MathUtils.lerp(group.current.position.x, x, damping);
    group.current.position.y = MathUtils.lerp(group.current.position.y, MathUtils.lerp(a.y, b.y, amount), damping);
    group.current.position.z = MathUtils.lerp(group.current.position.z, MathUtils.lerp(a.depth, b.depth, amount), damping);
    group.current.rotation.y = MathUtils.lerp(group.current.rotation.y, MathUtils.lerp(a.rotation, b.rotation, amount) + pointer.current.x * 0.25, damping);
    group.current.rotation.x = MathUtils.lerp(group.current.rotation.x, -0.2 - pointer.current.y * 0.16, damping);
    camera.position.z = MathUtils.lerp(camera.position.z, MathUtils.lerp(a.z, b.z, amount), damping);
    camera.rotation.y = MathUtils.lerp(camera.rotation.y, MathUtils.lerp(a.cameraTilt, b.cameraTilt, amount), damping);
  });

  const light = theme === "light";
  const metal = light ? "#7186a8" : "#7c8db0";
  const signal = light ? "#315ac3" : "#739dff";
  return (
    <>
      <ambientLight intensity={light ? 1.2 : 0.55} />
      <directionalLight position={[4, 5, 6]} intensity={light ? 2 : 3} color="#dbe7ff" />
      <directionalLight position={[-5, -2, 1]} intensity={1.8} color={signal} />
      <group ref={group} position={[mobile ? 0.8 : 2, 0.8, 0]} rotation={[-0.2, 0.1, 0.12]} scale={mobile ? 0.8 : 1}>
        <mesh rotation={[0.5, 0.2, 0]}>
          <torusGeometry args={[1.45, 0.075, 12, mobile ? 64 : 128]} />
          <meshStandardMaterial color={metal} metalness={0.82} roughness={0.25} />
        </mesh>
        <mesh rotation={[-0.7, 0.8, 0.3]}>
          <torusGeometry args={[1.15, 0.025, 8, mobile ? 48 : 96]} />
          <meshStandardMaterial color={signal} metalness={0.7} roughness={0.3} emissive={signal} emissiveIntensity={0.12} />
        </mesh>
        <mesh rotation={[0.2, 0.4, 0.1]}>
          <icosahedronGeometry args={[0.78, mobile ? 0 : 1]} />
          <meshStandardMaterial color={metal} metalness={0.7} roughness={0.32} flatShading />
        </mesh>
        <mesh rotation={[0.2, 0.4, 0.1]}>
          <icosahedronGeometry args={[0.84, 0]} />
          <meshBasicMaterial color={signal} wireframe />
        </mesh>
      </group>
    </>
  );
}

export default function Scene3D(props: SceneProps) {
  const [available, setAvailable] = useState(false);
  const [lost, setLost] = useState(false);
  const [visible, setVisible] = useState(!document.hidden);
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) {
        console.warn("WebGL is unavailable; using the static background.");
        return;
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      setAvailable(true);
    } catch (error) {
      console.warn("WebGL is unavailable; using the static background.", error);
    }
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  if (!available || lost) return null;
  return (
    <div className="scene-stage" aria-hidden="true">
      <SceneBoundary>
        <Canvas
          dpr={[1, 2]}
          frameloop={props.reducedMotion || !visible ? "demand" : "always"}
          camera={{ position: [0, 0, 7.6], fov: 40 }}
          gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        >
          <RendererGuard onLost={() => setLost(true)} />
          <Sculpture {...props} />
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
