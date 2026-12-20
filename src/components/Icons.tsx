// Small line drawings inherit the colour of the button that contains them.
const paths = {
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  github: "M8 21v-3c-5 1-4-2-6-3m14 6v-4c0-1-.4-1.6-1-2 3-.4 6-1.5 6-6a5 5 0 0 0-1.5-3.7c.4-1.3.2-2.6-.1-3.3-1.5 0-3.3 1-4.1 1.6a13 13 0 0 0-6.6 0C7.9 3 6 2 4.5 2c-.4 1-.5 2.3 0 3.4A5 5 0 0 0 3 9c0 4.5 3 5.6 6 6-.7.5-1 1.2-1 2",
  linkedin: "M3 9h3.5v12H3z M10 9h3.4v1.7C15 7.6 21 8 21 13.2V21h-3.6v-6.8c0-3.1-3.9-3-3.9.2V21H10z M6.6 4.5a1.9 1.9 0 1 1-3.8 0 1.9 1.9 0 0 1 3.8 0",
  sound: "M2 10v4M6 6v12M10 2v20M14 8v8M18 5v14M22 10v4",
  mute: "M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5",
  music: "M9 17V5l11-2v12M9 9l11-2M9 17a3.5 2.6 0 1 1-7 0 3.5 2.6 0 1 1 7 0M20 15a3.5 2.6 0 1 1-7 0 3.5 2.6 0 1 1 7 0",
  book: "M12 6C8 3 5 3 2 4v15q5-2 10 1 5-3 10-1V4q-5-2-10 2v14",
  pin: "M12 22Q4 14 4 10a8 8 0 1 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  star: "M12 1Q13 11 22 12 13 13 12 23 11 13 2 12 11 11 12 1Z",
  close: "M5 5l14 14M5 19 19 5",
  menu: "M3 6h18M3 12h14M3 18h18",
  volume: "M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-6 2v4",
};
export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>;
}

export function Moon() {
  return <svg viewBox="0 0 54 54" width="48" height="48" aria-hidden="true" fill="currentColor">
    <path d="M25 5a22 22 0 1 0 23 30C26 51 6 21 25 5"/>
    <path d="M33 6Q34 20 46 21Q34 22 33 36Q32 22 20 21Q32 20 33 6M46 4l1 5 4 1-4 1-1 5-1-5-4-1 4-1z"/>
    <ellipse cx="26" cy="27" rx="29" ry="7" transform="rotate(-37 26 27)" fill="none" stroke="currentColor" strokeWidth=".8"/>
  </svg>;
}
