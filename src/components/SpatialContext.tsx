import { createContext, useContext, useRef, useState, type ReactNode, type RefObject } from "react";
import { content } from "../content";

export type SceneInteraction = {
  x: number;
  y: number;
  inside: boolean;
  dragging: boolean;
  orbitX: number;
  orbitY: number;
  hit: string | null;
  pick: ((x: number, y: number) => string | null) | null;
};

type SpatialState = {
  ready: boolean | null;
  setReady: (ready: boolean) => void;
  hovered: string | null;
  setHovered: (slug: string | null) => void;
  selected: string | null;
  setSelected: (slug: string | null) => void;
  interaction: RefObject<SceneInteraction>;
};

const SpatialContext = createContext<SpatialState | null>(null);

export function SpatialProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(content.projects[0].slug);
  const interaction = useRef<SceneInteraction>({
    x: 0, y: 0, inside: false, dragging: false, orbitX: 0, orbitY: 0, hit: null, pick: null,
  });
  return (
    <SpatialContext.Provider value={{ ready, setReady, hovered, setHovered, selected, setSelected, interaction }}>
      {children}
    </SpatialContext.Provider>
  );
}

export function useSpatial() {
  const state = useContext(SpatialContext);
  if (!state) throw new Error("Spatial controls require SpatialProvider.");
  return state;
}
