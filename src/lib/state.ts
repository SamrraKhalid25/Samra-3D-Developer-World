export interface CameraKey {
  x: number;
  y: number;
  z: number;
  tx: number;
  ty: number;
  tz: number;
  fov: number;
  roll: number;
  fog: number;
  studioLight: number;
}

export interface LayerState {
  portal: number;
  voidGlyphs: number;
  cityShift: number;
  cityLift: number;
  roomLight: number;
  monitorLight: number;
  aboutHolo: number;
  skillOrbs: number;
  glassPanels: number;
  terminalScreen: number;
  endingFx: number;
  scrim: number;
  vignette: number;
  dust: number;
}

export interface WorldState {
  cam: CameraKey;
  layers: LayerState;
  pointer: { x: number; y: number; tx: number; ty: number };
  progress: number;
  reducedMotion: boolean;
  isMobile: boolean;
}

export const worldState: WorldState = {
  cam: {
    x: 1.8, y: 2.6, z: 10.6,
    tx: 0.5, ty: 2.3, tz: -2.0,
    fov: 58, roll: -0.018, fog: 0.036, studioLight: 0.08,
  },
  layers: {
    portal: 1,
    voidGlyphs: 1,
    cityShift: 0,
    cityLift: 0,
    roomLight: 0.08,
    monitorLight: 0.1,
    aboutHolo: 0,
    skillOrbs: 0,
    glassPanels: 0,
    terminalScreen: 0,
    endingFx: 0,
    scrim: 0,
    vignette: 0.92,
    dust: 0.6,
  },
  pointer: { x: 0, y: 0, tx: 0, ty: 0 },
  progress: 0,
  reducedMotion: false,
  isMobile: false,
};

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
