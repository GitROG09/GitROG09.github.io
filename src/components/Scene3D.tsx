import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  BufferGeometry, Float32BufferAttribute, MathUtils, Raycaster, Vector2,
  type Group, type Mesh,
} from "three";
import { content } from "../content";
import { useSpatial } from "./SpatialContext";

gsap.registerPlugin(ScrollTrigger);

type Theme = "dark" | "light";
type SceneProps = { theme: Theme; reducedMotion: boolean; pathname: string };
const positions = [
  [-1.25, 0.65, 0],
  [1.15, 0.7, -0.5],
  [-1.1, -0.75, -0.8],
  [1.25, -0.7, 0],
] as const;
const connections = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]] as const;

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.warn("The 3D scene could not be displayed.", error);
    this.props.onFailure();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function RendererGuard({ onLost }: { onLost: () => void }) {
  const gl = useThree((state) => state.gl);
  useEffect(() => {
    const handleLost = () => {
      console.warn("The 3D scene lost its WebGL context.");
      onLost();
    };
    gl.domElement.addEventListener("webglcontextlost", handleLost);
    return () => gl.domElement.removeEventListener("webglcontextlost", handleLost);
  }, [gl, onLost]);
  return null;
}

function Journey({ theme, pathname }: Omit<SceneProps, "reducedMotion">) {
  const { hovered, selected, setHovered, interaction } = useSpatial();
  const constellation = useRef<Group>(null);
  const nodes = useRef<(Group | null)[]>([]);
  const meshes = useRef<(Mesh | null)[]>([]);
  const motion = useRef({ scroll: window.scrollY, marks: [0, 1, 2, 3, 4] });
  const raycaster = useMemo(() => new Raycaster(), []);
  const pointer = useMemo(() => new Vector2(), []);
  const edges = useMemo(() => connections.map(() => {
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(new Float32Array(6), 3));
    return geometry;
  }), []);
  const { viewport, size, camera } = useThree();
  const active = hovered ?? selected;
  const activeIndex = content.projects.findIndex((project) => project.slug === active);
  const mobile = size.width < 701;

  useEffect(() => () => edges.forEach((geometry) => geometry.dispose()), [edges]);

  useEffect(() => {
    interaction.current.pick = (x, y) => {
      pointer.set(x / size.width * 2 - 1, -(y / size.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const targets = meshes.current.filter((mesh): mesh is Mesh => mesh !== null);
      const hit = raycaster.intersectObjects(targets, false)[0]?.object.userData.slug;
      return typeof hit === "string" ? hit : null;
    };
    return () => { interaction.current.pick = null; };
  }, [camera, interaction, pointer, raycaster, size]);

  useEffect(() => {
    const measure = () => {
      const top = (element: Element) => element.getBoundingClientRect().top + window.scrollY;
      const work = document.getElementById("work");
      const skills = document.getElementById("skills");
      const contact = document.getElementById("contact");
      if (!work || !skills || !contact) {
        motion.current.marks = [0, 1, 2, 3, 4];
        return;
      }
      const workTop = top(work);
      const workEnd = Math.max(workTop + 1, top(work) + work.clientHeight - window.innerHeight * 0.8);
      const skillsTop = Math.max(workEnd + 1, top(skills));
      motion.current.marks = [0, workTop, workEnd, skillsTop, Math.max(skillsTop + 1, top(contact))];
    };
    measure();
    const trigger = ScrollTrigger.create({
      start: 0,
      end: () => Math.max(1, ScrollTrigger.maxScroll(window)),
      onRefresh: measure,
      onUpdate: () => { motion.current.scroll = window.scrollY; },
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
  }, [pathname]);

  useFrame(({ camera }, delta) => {
    const damping = 1 - Math.exp(-4 * Math.min(delta, 0.1));
    const { scroll, marks } = motion.current;
    const depths = [7, -7, -7, -22, -37];
    let segment = 0;
    while (segment < 3 && scroll > marks[segment + 1]) segment++;
    const progress = MathUtils.smoothstep(scroll, marks[segment], marks[segment + 1]);
    const depth = MathUtils.lerp(depths[segment], depths[segment + 1], progress);
    const surface = document.querySelector<HTMLElement>(".constellation-surface");
    const bounds = surface?.getBoundingClientRect();
    const inView = !!bounds && bounds.bottom > 72 && bounds.top < size.height;
    const focus = inView && activeIndex >= 0 ? positions[activeIndex] : null;
    camera.position.z = MathUtils.lerp(camera.position.z, depth, damping);
    camera.position.x = MathUtils.lerp(camera.position.x, focus ? focus[0] * 0.22 : 0, damping);
    camera.position.y = MathUtils.lerp(camera.position.y, focus ? focus[1] * 0.16 : 0, damping);
    camera.rotation.y = MathUtils.lerp(camera.rotation.y, focus ? -focus[0] * 0.015 : 0, damping);

    if (!constellation.current || !bounds) return;
    const view = viewport.getCurrentViewport(camera, [0, 0, -15]);
    constellation.current.position.x = ((bounds.left + bounds.width / 2) / size.width - 0.5) * view.width;
    constellation.current.position.y = (0.5 - (bounds.top + bounds.height / 2) / size.height) * view.height;
    const fit = Math.min(bounds.width / size.width * view.width / 4.4, bounds.height / size.height * view.height / 3.2);
    constellation.current.scale.setScalar(Math.max(0.35, fit));
    const input = interaction.current;
    if (!input.dragging) {
      input.orbitX = MathUtils.lerp(input.orbitX, 0, damping);
      input.orbitY = MathUtils.lerp(input.orbitY, 0, damping);
    }
    constellation.current.rotation.x = MathUtils.lerp(constellation.current.rotation.x, input.orbitX, damping);
    constellation.current.rotation.y = MathUtils.lerp(constellation.current.rotation.y, input.orbitY, damping);
    nodes.current.forEach((node, index) => {
      if (!node) return;
      const position = positions[index];
      node.position.z = MathUtils.lerp(node.position.z, position[2] + (index === activeIndex ? 0.9 : 0), damping);
      const scale = index === activeIndex ? 1.25 : 1;
      node.scale.setScalar(MathUtils.lerp(node.scale.x, scale, damping));
    });
    connections.forEach(([a, b], index) => {
      const from = nodes.current[a];
      const to = nodes.current[b];
      if (!from || !to) return;
      const attribute = edges[index].getAttribute("position");
      attribute.setXYZ(0, from.position.x, from.position.y, from.position.z);
      attribute.setXYZ(1, to.position.x, to.position.y, to.position.z);
      attribute.needsUpdate = true;
      edges[index].computeBoundingSphere();
    });

    if (input.inside && !input.dragging && inView) {
      const next = input.pick?.(input.x, input.y) ?? null;
      if (next !== input.hit) {
        input.hit = next;
        setHovered(next);
      }
    }
  });

  const light = theme === "light";
  const signal = light ? "#315ac3" : "#7ba2ff";
  const metal = light ? "#8194b3" : "#657aab";
  return (
    <>
      <ambientLight intensity={light ? 1.1 : 0.6} />
      <directionalLight position={[4, 5, 6]} intensity={2.5} color="#dbe7ff" />
      <directionalLight position={[-5, -2, 1]} intensity={1.4} color={signal} />
      <group position={[mobile ? 0.8 : 2.1, 0.7, 0]} rotation={[0.25, 0.3, 0.1]}>
        <mesh><torusGeometry args={[1.5, 0.035, 8, 80]} /><meshStandardMaterial color={metal} metalness={0.8} roughness={0.3} /></mesh>
        <mesh rotation={[0.9, 0.4, 0]}><torusGeometry args={[1.15, 0.025, 8, 64]} /><meshStandardMaterial color={signal} metalness={0.7} roughness={0.3} /></mesh>
        <mesh><icosahedronGeometry args={[0.7, 1]} /><meshStandardMaterial color={metal} metalness={0.7} roughness={0.4} flatShading /></mesh>
      </group>
      <group ref={constellation} position={[0, 0, -15]}>
        {connections.map(([a, b], index) => (
          <lineSegments key={`${a}-${b}`} geometry={edges[index]}>
            <lineBasicMaterial color={signal} transparent opacity={activeIndex === a || activeIndex === b ? 0.95 : 0.28} />
          </lineSegments>
        ))}
        {content.projects.map((project, index) => (
          <group key={project.slug} ref={(node) => { nodes.current[index] = node; }} position={positions[index]}>
            <mesh>
              {index === 0 && <icosahedronGeometry args={[0.34, 1]} />}
              {index === 1 && <octahedronGeometry args={[0.38, 0]} />}
              {index === 2 && <dodecahedronGeometry args={[0.34, 0]} />}
              {index === 3 && <tetrahedronGeometry args={[0.42, 0]} />}
              <meshStandardMaterial color={index === activeIndex ? signal : metal} metalness={0.7} roughness={0.3} emissive={signal} emissiveIntensity={index === activeIndex ? 0.45 : 0.04} flatShading />
            </mesh>
            <mesh ref={(node) => { meshes.current[index] = node; }} userData={{ slug: project.slug }} visible={false}>
              <sphereGeometry args={[0.6, 8, 6]} />
              <meshBasicMaterial />
            </mesh>
            <mesh>
              <icosahedronGeometry args={[0.47, 0]} />
              <meshBasicMaterial color={signal} wireframe transparent opacity={index === activeIndex ? 0.8 : 0.3} />
            </mesh>
          </group>
        ))}
      </group>
      <group position={[1.5, 0.3, -30]} rotation={[0.35, 0.6, 0]}>
        <mesh><icosahedronGeometry args={[1.3, 1]} /><meshBasicMaterial color={signal} wireframe transparent opacity={0.4} /></mesh>
        <mesh rotation={[0.7, 0.5, 0]}><torusGeometry args={[1.8, 0.025, 8, 64]} /><meshStandardMaterial color={metal} metalness={0.7} roughness={0.3} /></mesh>
      </group>
      <group position={[1.4, 0, -45]} rotation={[0.6, 0.2, 0]}>
        <mesh><octahedronGeometry args={[1.15, 0]} /><meshStandardMaterial color={metal} metalness={0.75} roughness={0.35} flatShading /></mesh>
        <mesh rotation={[0.7, 0.5, 0]}><torusGeometry args={[1.7, 0.035, 8, 64]} /><meshStandardMaterial color={signal} metalness={0.7} roughness={0.3} /></mesh>
      </group>
    </>
  );
}

export default function Scene3D(props: SceneProps) {
  const { setReady } = useSpatial();
  const [available, setAvailable] = useState(false);
  const [lost, setLost] = useState(false);
  const [visible, setVisible] = useState(!document.hidden);
  useEffect(() => {
    if (props.reducedMotion) {
      setReady(false);
      return;
    }
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) {
        console.warn("WebGL is unavailable; using the standard portfolio.");
        setReady(false);
        return;
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      setAvailable(true);
    } catch (error) {
      console.warn("WebGL is unavailable; using the standard portfolio.", error);
      setReady(false);
    }
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      setReady(false);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [props.reducedMotion, setReady]);

  if (props.reducedMotion || !available || lost) return null;
  return (
    <div className="scene-stage" aria-hidden="true">
      <SceneBoundary onFailure={() => setReady(false)}>
        <Canvas
          dpr={[1, 2]}
          frameloop={visible ? "always" : "demand"}
          camera={{ position: [0, 0, 7], fov: 40 }}
          gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
          onCreated={() => setReady(true)}
        >
          <RendererGuard onLost={() => { setReady(false); setLost(true); }} />
          <Journey theme={props.theme} pathname={props.pathname} />
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
