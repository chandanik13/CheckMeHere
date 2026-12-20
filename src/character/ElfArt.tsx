import { ElfHead, Tails } from "./ElfHead";

// The guide is made of independent illustrated parts, all in the same coordinates.
function Paint() {
  const colors = {
    hair: ["#ffffff","#e2e9ff","#a0a2d0"], eye: ["#14334b","#218577","#99ffd4"],
    hat: ["#242246","#224667","#132338"], dress: ["#fffff7","#fff6e4","#bbbddd"],
    gold: ["#fff3a7","#f2ba5d","#ac6333"],
  };
  return <defs>
    {Object.entries(colors).map(([id, stops]) => <linearGradient id={id} key={id} x2="0" y2="1">
      {stops.map((color,i) => <stop key={color} offset={i/2} stopColor={color}/>)}
    </linearGradient>)}
  </defs>;
}

function Staff() {
  return <g className="staff">
    <path d="M224 306L241 123" stroke="#5a3653" strokeWidth="10"/>
    <path d="M224 306L241 123" stroke="#efb35b" strokeWidth="5"/>
    <path d="M224 301l6 6-7 12-5-12Z" fill="url(#gold)"/>
    <g transform="translate(243 102) rotate(5)" strokeWidth="2">
      <path d="M0 40Q-49 5-13-25Q-31 3 0 21Q31 3 13-25Q49 5 0 40Z" fill="url(#gold)"/>
      <circle r="25" fill="none" stroke="#ffdc82" strokeWidth="2.7"/>
      <path d="M-9 33H9L0 57Z" fill="url(#gold)"/>
      <path className="crystal" fill="#9cfff1" stroke="#fffddb" d="M0-24L6-7 18-2 6 4 0 21-6 4-18-2-6-7Z"/>
      <path fill="#40d3d7" stroke="none" d="M0-13V12L5-2Z"/>
    </g>
  </g>;
}

function Body() {
  return <>
    <path d="M97 171L73 217Q65 257 49 262Q91 292 132 276Q167 288 211 262Q190 256 171 178Z" fill="url(#hat)"/>
    <g className="boots">
      {[0, 35].map(x => <g key={x} transform={"translate("+x+" 0)"}>
        <g className={x ? "right-leg" : "left-leg"}>
          <path d="M101 258H124L121 301H104Z" fill="#252943"/>
          <path d="M100 279H124L122 310Q103 317 90 310Q87 301 102 297Z" fill="#684357"/>
          <path d="M100 282H123M94 307H118" stroke="#e4ae69" strokeWidth="4"/>
        </g>
      </g>)}
    </g>
    <path d="M98 178H161L178 264Q132 281 81 263Z" fill="#173452"/>
    <path fill="url(#dress)" d="M102 172L124 181 120 222 102 275 68 262Q99 223 91 191ZM157 171L135 181 141 224 159 275 193 262Q162 225 170 188Z"/>
    <path fill="none" stroke="#e6a857" strokeWidth="4" d="M119 196Q117 231 99 267L77 259M141 196Q144 231 163 267L185 259M112 257Q130 262 148 257"/>
    <path d="M96 215Q130 222 164 215L167 227Q134 234 93 227Z" fill="#854b45"/>
    <path d="M119 223L130 213 141 223 130 233Z" fill="url(#gold)"/>
    <g className="arm">
      <path d="M90 219Q74 244 66 237Q55 232 68 222Q64 209 75 217Z" fill="#ffdcc9"/>
      <path d="M98 177Q87 180 58 216L84 234Q103 212 111 195Z" fill="url(#dress)"/>
      <path d="M65 211L87 227" stroke="#e8ab58" strokeWidth="5"/>
    </g>
    <path d="M157 178Q170 200 206 195L213 225Q159 231 152 197Z" fill="url(#dress)"/>
    <path d="M201 198L207 224" stroke="#e8ab58" strokeWidth="5"/>
    <path d="M97 158Q128 170 164 158L183 192Q166 205 132 190Q102 205 79 192Z" fill="#23616a"/>
    <path d="M85 189Q104 199 130 185Q156 199 177 189" stroke="#ffcf7b" fill="none"/>
    <path d="M116 184L130 172 144 184 130 203Z" fill="url(#gold)"/>
    <path fill="#40d9cc" stroke="#a46449" strokeWidth="1.4" d="M123 185L130 178 137 185 130 196Z"/>
  </>;
}

export function ElfArt() {
  return <svg viewBox="0 0 280 326" className="elf" aria-hidden="true" stroke="#352641"
    strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
    <Paint/>
    <g className="figure">
      <Tails/><Body/><ElfHead/><Staff/>
      <path d="M211 201Q218 191 226 201Q236 195 240 203Q246 218 229 220H213Z" fill="#ffddca"/>
    </g>
  </svg>;
}
