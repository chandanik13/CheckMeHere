// The lid pivots at its hinge. Only the mimic has a set of teeth.
export function Chest({ index, mimic }: { index: number; mimic: boolean }) {
  const colors = ["#944335", "#445087", "#216861", "#b03b72"];
  const shade = colors[index % colors.length];
  return <svg className="chest" viewBox="0 0 146 128" aria-hidden="true" strokeLinejoin="round">
    <ellipse cx="73" cy="111" rx="60" ry="7" fill="#080d20" opacity=".6"/>
    <g stroke="#291c32" strokeWidth="2.6" fill={shade}>
      <path d="M21 64H126L120 108Q68 116 26 108Z"/>
      <path d="M24 84H123M25 97H122" opacity=".55"/>
      <path fill="#dc9751" d="M20 63H33L36 104Q71 108 111 104L114 63H126L121 111Q72 118 25 111Z"/>
      <path fill="#351c36" d="M20 65L30 47H116L126 65Z"/>
      {mimic && <path fill="#fffbdd" d="M23 66L34 55 41 66 51 52 60 66 71 54 82 66 91 53 102 66 112 54 122 66Z"/>}
      <path fill="#ffda84" d="M18 66H128V74H18Z"/>
      <g className="lid">
        <path d="M17 63Q13 30 40 28H107Q133 30 129 63Z"/>
        <path d="M21 44H125M19 55H127" fill="none" opacity=".55"/>
        <path fill="#ffcf79" d="M16 63Q14 27 41 27H52Q35 30 34 60H112Q112 32 95 27H106Q133 29 130 64Z"/>
        <path fill="#ffdd95" d="M15 59H131V67H15Z"/>
        <path fill="#f3b757" d="M56 56L73 48 90 56 87 78 73 87 59 78Z"/>
        <path fill="#fff5b5" d="M64 62L73 54 82 62 73 78Z"/>
        <path fill="#54eadb" d="M68 62L73 57 78 62 73 72Z" strokeWidth="1"/>
        <path stroke="#ffeca6" fill="none" d="M43 32H102M22 60H52M92 60H125" strokeWidth="2"/>
      </g>
    </g>
    {[32,113].map(x => <circle key={x} cx={x} cy="102" r="2" fill="#fff6be"/>)}
    <path className="glint" fill="#fff6bd" d="M20 11Q20 29 36 30 20 31 20 49 19 31 4 30 19 29 20 11M126 9l2 9 7 2-7 2-2 9-2-9-7-2 7-2z"/>
  </svg>;
}
