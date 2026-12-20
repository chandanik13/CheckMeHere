export type Point = { x: number; y: number };
export type Pose = "sleep" | "ready" | "walk" | "look" | "wave" | "cast" | "bow"
  | "grab" | "drop" | "idle" | "caught" | "dizzy";

// The controller uses these methods without needing to know how the elf is drawn.
export interface CharacterSlot {
  readonly state: Pose;
  sleep(): void;
  ready(): void;
  walk(destination: Point): void;
  look(cursor: Point): void;
  wave(): void;
  cast(): void;
  bow(): void;
  place(destination: Point): void;
  grab(at: Point): void;
  drag(at: Point): void;
  drop(floor: Point): void;
  mimic(chest: Point, home: Point): void;
  dispose(): void;
}
