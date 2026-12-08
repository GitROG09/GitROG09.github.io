import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { Vector3 } from "three";

type Props = {
  theme: "dark" | "light";
  mobile: boolean;
  active: boolean;
  playing: boolean;
  sequence: number;
  onReady: () => void;
  onFailure: () => void;
  onComplete: () => void;
};

const start = new Vector3(8, 5.5, 9.5);
const finish = new Vector3(5.5, 3.8, 8);
const mobilePosition = new Vector3(5.5, 4.4, 9);
const target = new Vector3(0, 0.5, -0.3);

function CameraSequence({ mobile, playing, sequence, onComplete }: Pick<Props, "mobile" | "playing" | "sequence" | "onComplete">) {
  const { camera, invalidate } = useThree();
  const elapsed = useRef(0);
  const complete = useRef(false);
  useEffect(() => {
    elapsed.current = 0;
    complete.current = false;
    camera.position.copy(mobile ? mobilePosition : playing ? start : finish);
    camera.lookAt(target);
    invalidate();
  }, [camera, invalidate, mobile, sequence]);
  useEffect(() => {
    if (!playing) {
      camera.position.copy(mobile ? mobilePosition : finish);
      camera.lookAt(target);
      invalidate();
    }
  }, [camera, invalidate, mobile, playing]);
  useFrame((_, delta) => {
    if (!playing || complete.current) return;
    elapsed.current += Math.min(delta, 0.05);
    const progress = Math.min(elapsed.current / 4.5, 1);
    const eased = 1 - (1 - progress) ** 3;
    camera.position.lerpVectors(start, finish, eased);
    camera.lookAt(target);
    if (progress === 1) {
      complete.current = true;
      onComplete();
    }
  });
  return null;
}

function ContextMonitor({ onFailure }: Pick<Props, "onFailure">) {
  const { gl } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    const handleLost = (event: Event) => {
      event.preventDefault();
      console.warn("The 3D workspace lost its WebGL context.");
      onFailure();
    };
    canvas.addEventListener("webglcontextlost", handleLost);
    return () => canvas.removeEventListener("webglcontextlost", handleLost);
  }, [gl, onFailure]);
  return null;
}

function Environment({ theme, mobile }: Pick<Props, "theme" | "mobile">) {
  const dark = theme === "dark";
  const desk = dark ? "#192a42" : "#a8bad2";
  const frame = dark ? "#293d59" : "#7189a7";
  const screen = dark ? "#0b192c" : "#e2eaf5";
  const accent = dark ? "#5b8cff" : "#234bb4";
  const signal = dark ? "#42d6e8" : "#0e7180";
  const line = dark ? "#526783" : "#94a9c5";
  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 7, 5]} intensity={1.8} />
      <directionalLight position={[-4, 3, -2]} intensity={0.5} color={accent} />
      <mesh position={[0, 0.9, -2.35]}>
        <planeGeometry args={[10, 4.5]} />
        <meshStandardMaterial color={dark ? "#101d30" : "#d4dfed"} />
      </mesh>
      {[-3.4, 0, 3.4].map((x) => (
        <mesh key={x} position={[x, 0.9, -2.32]}>
          <planeGeometry args={[0.025, 4.5]} />
          <meshBasicMaterial color={line} />
        </mesh>
      ))}
      <mesh position={[0, 2.85, -2.31]}>
        <planeGeometry args={[6.7, 0.035]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <mesh position={[0, -1.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color={dark ? "#0c1728" : "#dce5f1"} />
      </mesh>
      <gridHelper args={[12, 24, dark ? "#2a405a" : "#a8bbd2", dark ? "#2a405a" : "#a8bbd2"]} position={[0, -1.34, 0]} />
      <RoundedBox args={[5.5, 0.2, 2.7]} radius={0.06} position={[0, 0, 0]}>
        <meshStandardMaterial color={desk} />
      </RoundedBox>
      {[-2.2, 2.2].map((x) => (
        <RoundedBox key={x} args={[0.16, 1.3, 1.9]} radius={0.04} position={[x, -0.7, 0]}>
          <meshStandardMaterial color={frame} />
        </RoundedBox>
      ))}
      <RoundedBox args={[3, 1.8, 0.13]} radius={0.08} position={[0, 1.5, -0.72]}>
        <meshStandardMaterial color={frame} />
      </RoundedBox>
      <mesh position={[0, 1.5, -0.645]}>
        <planeGeometry args={[2.75, 1.55]} />
        <meshBasicMaterial color={screen} />
      </mesh>
      <group position={[0, 1.5, -0.63]}>
        <mesh position={[-0.8, 0.53, 0]}>
          <planeGeometry args={[0.8, 0.035]} />
          <meshBasicMaterial color={line} />
        </mesh>
        <mesh position={[0, -0.44, 0]}>
          <planeGeometry args={[2.2, 0.018]} />
          <meshBasicMaterial color={line} />
        </mesh>
        {[-0.74, 0, 0.74].map((x, index) => (
          <group key={x} position={[x, 0.02 + (index === 1 ? 0.16 : 0), 0]}>
            <mesh>
              <ringGeometry args={[0.14, 0.16, 24]} />
              <meshBasicMaterial color={index === 1 ? signal : accent} />
            </mesh>
            <mesh>
              <circleGeometry args={[0.035, 16]} />
              <meshBasicMaterial color={index === 1 ? signal : accent} />
            </mesh>
          </group>
        ))}
        <mesh position={[-0.37, 0.1, 0]} rotation={[0, 0, 0.21]}>
          <planeGeometry args={[0.5, 0.012]} />
          <meshBasicMaterial color={line} />
        </mesh>
        <mesh position={[0.37, 0.1, 0]} rotation={[0, 0, -0.21]}>
          <planeGeometry args={[0.5, 0.012]} />
          <meshBasicMaterial color={line} />
        </mesh>
      </group>
      <RoundedBox args={[0.18, 0.65, 0.18]} radius={0.03} position={[0, 0.45, -0.8]}>
        <meshStandardMaterial color={frame} />
      </RoundedBox>
      <RoundedBox args={[1.8, 0.08, 0.65]} radius={0.04} position={[0, 0.15, 0.55]}>
        <meshStandardMaterial color={frame} />
      </RoundedBox>
      {!mobile && (
        <group position={[-2.05, 1.1, -0.65]} rotation={[0, 0.32, 0]}>
          <RoundedBox args={[1.15, 1.15, 0.12]} radius={0.06}>
            <meshStandardMaterial color={frame} />
          </RoundedBox>
          <mesh position={[0, 0, 0.07]}>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial color={screen} />
          </mesh>
          {[0.25, 0.42, 0.3, 0.55].map((height, index) => (
            <mesh key={index} position={[-0.3 + index * 0.2, -0.32 + height / 2, 0.08]}>
              <planeGeometry args={[0.1, height]} />
              <meshBasicMaterial color={index === 0 ? signal : line} />
            </mesh>
          ))}
        </group>
      )}
      {!mobile && (
        <group position={[2.05, 0.19, 0.35]} rotation={[0, -0.22, 0]}>
          <RoundedBox args={[0.75, 0.13, 1]} radius={0.04}>
            <meshStandardMaterial color={frame} />
          </RoundedBox>
          <mesh position={[0, 0.071, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.62, 0.85]} />
            <meshBasicMaterial color={screen} />
          </mesh>
        </group>
      )}
    </>
  );
}

export default function WorkspaceScene({ theme, mobile, active, playing, sequence, onReady, onFailure, onComplete }: Props) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active && playing ? "always" : "demand"}
      camera={{ position: [5, 3.8, 7], fov: 36, near: 0.1, far: 100 }}
      gl={{ antialias: !mobile, powerPreference: "low-power" }}
      onCreated={onReady}
      fallback={null}
    >
      <CameraSequence mobile={mobile} playing={playing} sequence={sequence} onComplete={onComplete} />
      <ContextMonitor onFailure={onFailure} />
      <Environment theme={theme} mobile={mobile} />
    </Canvas>
  );
}
