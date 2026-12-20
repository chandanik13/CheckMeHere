// The two sides share the same drawing. Mirror it around the centre at x = 130.
const sides = ["", "translate(260 0) scale(-1 1)"];

export function Tails() {
  return <>{sides.map(side => <g key={side} transform={side}>
    <g className="tail" fill="url(#hair)">
      <path d="M80 117C28 121 46 177 30 198Q22 214 10 204Q12 225 35 216C8 239 41 278 69 252Q43 257 54 233C87 194 51 182 83 157Z"/>
      <path d="M65 146C48 165 67 190 33 218M62 193Q60 214 43 228Q30 242 50 254" stroke="#9497c1" fill="none" strokeWidth="1.8"/>
      <path d="M42 190Q47 157 57 151Q51 173 42 190M27 232L33 226 30 235Z" fill="white" stroke="none"/>
      <path d="M58 140Q38 127 39 146L61 153 55 171 75 154Z" fill="#2c858a"/>
      <circle cx="60" cy="149" r="6" fill="#e8b464"/>
    </g>
  </g>)}</>;
}

function Hat() {
  return <g transform="rotate(-6 130 80)">
    <ellipse cx="128" cy="77" rx="103" ry="26" fill="#30264a" stroke="#edc288" strokeWidth="4"/>
    <path fill="url(#hat)" d="M27 74Q49 68 63 62Q89 5 136 7Q167 3 182 19Q163 18 153 28Q179 35 197 67Q218 70 234 62Q226 94 164 80Q99 65 54 84Q27 94 27 74Z"/>
    <path fill="#54739b" stroke="none" opacity=".6" d="M73 55Q93 14 145 12Q103 23 108 41Z"/>
    <path fill="none" stroke="#efc879" strokeWidth="2" d="M30 81Q95 56 174 76Q215 86 231 66M181 20v15M95 37l30-10 15 10" />
    <path fill="#edc677" d="M181 30l5 9-5 9-5-9zM63 61Q124 29 188 56L195 67Q124 45 60 70Z"/>
    <path stroke="none" fill="#fff0b6" d="M125 16l2 9 7 2-7 2-2 9-2-9-7-2 7-2zM95 31l2 5 5 2-5 1-2 6-1-6-6-1 6-2z"/>
    <path fill="#17807b" d="M75 69Q39 68 41 44Q59 45 75 69M67 63Q51 35 74 27Q80 46 67 63Z"/>
    <g fill="#ffede5" stroke="#9d6681" strokeWidth="1.8">
      {[0,72,144,216,288].map(deg => <ellipse key={deg} cx="68" cy="53" rx="7" ry="11" transform={"rotate("+deg+" 68 64)"}/>)}
      <circle cx="68" cy="64" r="6" fill="#ffcf6f"/>
    </g>
  </g>;
}

export function ElfHead() {
  return <g className="head">
    <path fill="url(#hair)" d="M66 119Q52 44 129 43Q213 44 193 126L185 166 78 167Z"/>
    {sides.map(side => <g key={side} transform={side}>
      <path fill="#ffd6bc" d="M79 125Q54 125 37 112Q49 149 82 147Z"/>
      <path d="M76 134L51 123Q64 139 76 138Z" stroke="none" fill="#eaa193"/>
      <path d="M62 142v12" stroke="#ffc568"/>
      <path fill="#63eedb" stroke="#a67645" strokeWidth="2" d="M62 147l4 7-4 7-4-7z"/>
    </g>)}
    <path fill="#ffdfce" d="M72 115Q67 67 130 71Q196 73 188 126Q187 177 130 179Q69 177 72 115Z"/>
    <path stroke="none" fill="#f6c1ae" d="M80 119L84 90 157 76 184 118 155 103 157 118 132 109 105 116 113 100Z"/>
    {sides.map(side => <g key={side} transform={side}>
      <path d="M91 116q8-5 17-2" fill="none" stroke="#a57170" strokeWidth="2"/>
      <ellipse cx="91" cy="149" rx="12" ry="5" fill="#f19694" opacity=".56" stroke="none"/>
      <g className="eyes">
        <path fill="white" stroke="none" d="M91 126H116V146Q93 153 91 126Z"/>
        <g className="iris">
          <path fill="url(#eye)" d="M96 126H113V136Q113 147 104 147Q96 147 96 136Z" strokeWidth="1.6"/>
          <ellipse cx="105" cy="132" rx="4" ry="8" fill="#1c3947" stroke="none"/>
          <circle cx="100" cy="130" r="3.5" stroke="none" fill="white"/>
          <circle cx="107" cy="142" r="1.8" stroke="none" fill="white"/>
        </g>
        <path d="M116 128Q100 128 92 130L85 122Q100 125 116 125Z" fill="#342541" strokeWidth="1.5"/>
      </g>
      <path className="closed" d="M90 135q12 10 24 0" fill="none" strokeWidth="4"/>
      <path className="spiral" d="M103 134q7-2 5 4t-10-1q-4-13 11-11t4 20" fill="none" strokeWidth="3"/>
    </g>)}
    <path d="M125 156q5 4 10 0" fill="none" stroke="#984e5c" strokeWidth="2.4"/>
    <path fill="url(#hair)" d="M69 103Q57 53 122 52Q187 44 193 91L188 128Q175 126 164 94L165 114Q146 104 135 87Q136 100 144 109L122 101L116 85Q117 104 96 112L102 93Q94 110 78 119L75 134Q65 124 69 103Z"/>
    <path fill="url(#hair)" d="M76 109Q69 151 89 163Q77 136 88 107M180 105Q173 147 169 163Q195 152 188 104" strokeWidth="2"/>
    <path fill="none" stroke="#fff" strokeWidth="4" d="M89 88l-4 7M114 81l-1 6M153 81l6 10M182 89l3 8"/>
    <Hat/>
  </g>;
}
