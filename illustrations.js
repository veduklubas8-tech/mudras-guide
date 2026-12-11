/**
 * Bespoke fine-art botanical-manuscript SVG illustrations for the 8 main mudras
 * and the interactive Five Elements (Pancha Mahabhuta) hand diagram.
 * Palette: Warm parchment (#F7F3EB), sepia ink (#2B241D), watercolor skin tones,
 * antique gold (#C68B3C), terracotta (#A84B3B).
 */

const SHARED_DEFS = `
  <defs>
    <linearGradient id="skinFill" x1="18%" y1="12%" x2="85%" y2="90%">
      <stop offset="0%" stop-color="#F6E6D4"/>
      <stop offset="55%" stop-color="#EBD1B7"/>
      <stop offset="100%" stop-color="#DCBA99"/>
    </linearGradient>
    <linearGradient id="skinShade" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E5C6A8"/>
      <stop offset="100%" stop-color="#CE9F79"/>
    </linearGradient>
    <radialGradient id="goldHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#D9A354" stop-opacity="0.28"/>
      <stop offset="65%" stop-color="#C68B3C" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#C68B3C" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="energyPoint" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF5D6" stop-opacity="1"/>
      <stop offset="45%" stop-color="#D99B3E" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#B66E2E" stop-opacity="0"/>
    </radialGradient>
  </defs>
`;

const INK = '#2B241D';
const GOLD = '#C28736';
const SOFT_GOLD = '#D8AF6B';

export function getMudraSVG(id, titleText) {
  const safeTitle = titleText || `${id} mudra illustration`;
  const inner = MUDRA_ART[id] || MUDRA_ART.gyan;
  return `
    <svg class="mudra-svg" viewBox="0 0 320 320" role="img" aria-label="${safeTitle}" xmlns="http://www.w3.org/2000/svg">
      <title>${safeTitle}</title>
      ${SHARED_DEFS}
      ${inner}
    </svg>
  `;
}

const MUDRA_ART = {
  // 1. GYAN / CHIN MUDRA: Index tip touches thumb tip forming a clear circle; middle, ring, pinky extended
  gyan: `
    <!-- Sacred Geometry Halo -->
    <circle cx="160" cy="155" r="118" fill="url(#goldHalo)"/>
    <circle cx="160" cy="155" r="102" fill="none" stroke="${SOFT_GOLD}" stroke-width="1" stroke-dasharray="3 5" opacity="0.75"/>
    <circle cx="160" cy="155" r="82" fill="none" stroke="${GOLD}" stroke-width="0.8" opacity="0.45"/>
    <path d="M160 40 L166 54 L160 50 L154 54 Z M160 270 L166 256 L160 260 L154 256 Z M45 155 L59 149 L55 155 L59 161 Z M275 155 L261 149 L265 155 L261 161 Z" fill="${GOLD}" opacity="0.5"/>

    <!-- Wrist & Lower Palm -->
    <g stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <!-- Little Finger (extended, right-most) -->
      <path d="M198 184 C216 155 232 128 240 109 C244 99 256 104 252 115 C244 138 228 168 212 198" fill="url(#skinFill)"/>
      <!-- Ring Finger (extended) -->
      <path d="M178 168 C193 132 208 98 216 76 C220 65 234 70 230 82 C221 108 206 144 194 182" fill="url(#skinFill)"/>
      <!-- Middle Finger (extended, tallest) -->
      <path d="M155 158 C164 118 175 80 182 58 C186 46 201 51 197 64 C189 90 178 130 172 168" fill="url(#skinFill)"/>

      <!-- Palm Base & Wrist -->
      <path d="M108 278 C111 252 110 232 106 212 C101 186 112 162 136 154 C162 146 196 158 211 182 C221 198 214 226 196 244 C182 257 177 268 175 278" fill="url(#skinFill)"/>

      <!-- Subtle Palm Lines -->
      <path d="M142 186 C158 194 176 206 190 222" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.45"/>
      <path d="M156 174 C172 180 188 192 199 204" fill="none" stroke="${INK}" stroke-width="1.1" opacity="0.35"/>

      <!-- Index Finger curving around to meet Thumb -->
      <path d="M142 158 C134 128 118 104 98 105 C83 106 78 122 86 135 C92 145 103 152 112 156 C108 148 102 141 99 133 C96 125 100 119 107 120 C118 121 128 137 134 162" fill="url(#skinFill)"/>

      <!-- Thumb rising from left to touch Index tip -->
      <path d="M108 218 C86 206 74 184 79 162 C82 148 93 142 106 147 C115 150 118 159 112 166 C105 173 98 171 96 178 C95 187 104 198 118 206" fill="url(#skinShade)"/>

      <!-- Wrist Cuff Detail -->
      <path d="M108 278 C130 284 156 284 175 278" fill="none" stroke="${GOLD}" stroke-width="1.5" opacity="0.7"/>
    </g>

    <!-- Luminous Energy Seal Point where Index & Thumb meet -->
    <circle cx="107" cy="152" r="16" fill="url(#energyPoint)"/>
    <circle cx="107" cy="152" r="4.2" fill="#FFF8E2" stroke="${GOLD}" stroke-width="1.4"/>
  `,

  // 2. ANJALI MUDRA: Both palms pressed gently together upright at heart center
  anjali: `
    <!-- Sacred Lotus Halo -->
    <circle cx="160" cy="158" r="118" fill="url(#goldHalo)"/>
    <circle cx="160" cy="158" r="98" fill="none" stroke="${SOFT_GOLD}" stroke-width="1" stroke-dasharray="2 5" opacity="0.75"/>
    <!-- Subtle lotus petals behind -->
    <g fill="none" stroke="${GOLD}" stroke-width="1.1" opacity="0.45">
      <path d="M160 50 C140 82 140 120 160 148 C180 120 180 82 160 50 Z"/>
      <path d="M160 158 C122 132 95 102 88 74 C116 86 142 114 160 158 Z"/>
      <path d="M160 158 C198 132 225 102 232 74 C204 86 178 114 160 158 Z"/>
      <path d="M160 182 C116 176 82 160 66 138 C98 138 132 152 160 182 Z"/>
      <path d="M160 182 C204 176 238 160 254 138 C222 138 188 152 160 182 Z"/>
    </g>

    <g stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <!-- Left Wrist & Forearm angle -->
      <path d="M68 258 C92 246 112 234 126 220 L144 246 C126 262 104 274 78 286" fill="url(#skinShade)"/>
      <!-- Right Wrist & Forearm angle -->
      <path d="M252 258 C228 246 208 234 194 220 L176 246 C194 262 216 274 242 286" fill="url(#skinShade)"/>

      <!-- Left Hand (outer silhouette pressed to center) -->
      <path d="M160 62 C152 62 148 72 146 92 L138 148 C132 164 124 188 124 210 C124 232 138 248 160 252 Z" fill="url(#skinFill)"/>
      <!-- Right Hand (outer silhouette pressed to center) -->
      <path d="M160 62 C168 62 172 72 174 92 L182 148 C188 164 196 188 196 210 C196 232 182 248 160 252 Z" fill="url(#skinFill)"/>

      <!-- Finger edge contours (index/middle/ring layered subtly) -->
      <path d="M148 82 C142 88 139 108 136 138" fill="none" stroke="${INK}" stroke-width="1.3" opacity="0.65"/>
      <path d="M172 82 C178 88 181 108 184 138" fill="none" stroke="${INK}" stroke-width="1.3" opacity="0.65"/>
      <path d="M141 102 C134 114 130 136 128 164" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.5"/>
      <path d="M179 102 C186 114 190 136 192 164" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.5"/>

      <!-- Thumbs resting together at the front center -->
      <path d="M160 128 C151 130 146 146 146 172 C146 196 151 218 160 228 C169 218 174 196 174 172 C174 146 169 130 160 128 Z" fill="url(#skinShade)"/>
      <!-- Center meeting line -->
      <line x1="160" y1="62" x2="160" y2="252" stroke="${INK}" stroke-width="1.7"/>
    </g>

    <!-- Heart Center Golden Glow -->
    <circle cx="160" cy="176" r="18" fill="url(#energyPoint)"/>
    <circle cx="160" cy="176" r="4" fill="#FFF8E2" stroke="${GOLD}" stroke-width="1.3"/>
  `,

  // 3. DHYANA MUDRA: Right hand resting palm-up atop left hand palm-up, thumbs touching to form mystic oval
  dhyana: `
    <!-- Tranquil Concentric Halo -->
    <circle cx="160" cy="160" r="118" fill="url(#goldHalo)"/>
    <circle cx="160" cy="160" r="100" fill="none" stroke="${SOFT_GOLD}" stroke-width="1" stroke-dasharray="4 4" opacity="0.7"/>
    <circle cx="160" cy="160" r="76" fill="none" stroke="${GOLD}" stroke-width="0.9" opacity="0.45"/>

    <g stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <!-- Left Wrist (entering from left) -->
      <path d="M36 172 C62 174 82 178 98 186 L92 228 C74 224 54 222 36 222" fill="url(#skinShade)"/>
      <!-- Right Wrist (entering from right) -->
      <path d="M284 172 C258 174 238 178 222 186 L228 228 C246 224 266 222 284 222" fill="url(#skinShade)"/>

      <!-- Bottom (Left) Hand palm-up cradle -->
      <path d="M90 198 C108 182 138 178 178 182 C208 185 232 196 236 212 C239 226 222 242 192 248 C154 256 108 250 92 232 C84 222 83 208 90 198 Z" fill="url(#skinShade)"/>
      <!-- Bottom hand finger tips peeking softly on right -->
      <path d="M204 200 C222 202 234 208 236 215" fill="none" stroke="${INK}" stroke-width="1.3" opacity="0.5"/>
      <path d="M196 216 C214 218 226 222 230 229" fill="none" stroke="${INK}" stroke-width="1.3" opacity="0.5"/>

      <!-- Top (Right) Hand resting palm-up directly over Left Hand -->
      <path d="M226 188 C210 170 176 164 136 168 C106 171 86 184 86 198 C86 214 108 228 144 232 C182 236 216 226 228 210 C233 203 232 194 226 188 Z" fill="url(#skinFill)"/>
      <!-- Soft stacked finger lines on top hand -->
      <path d="M116 184 C138 180 166 180 186 185" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.45"/>
      <path d="M108 198 C134 195 164 196 186 201" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.45"/>
      <path d="M114 212 C138 210 164 211 182 215" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.4"/>

      <!-- Left Thumb arcing up & inward to meet right thumb -->
      <path d="M88 186 C86 154 106 130 136 126 C148 124 157 128 160 134 C156 142 146 145 135 146 C116 148 106 164 106 184" fill="url(#skinFill)"/>
      <!-- Right Thumb arcing up & inward to meet left thumb -->
      <path d="M232 186 C234 154 214 130 184 126 C172 124 163 128 160 134 C164 142 174 145 185 146 C204 148 214 164 214 184" fill="url(#skinFill)"/>
    </g>

    <!-- Mystic Triangle Subtle Outline -->
    <polygon points="160,134 114,186 206,186" fill="none" stroke="${GOLD}" stroke-width="1" stroke-dasharray="3 4" opacity="0.65"/>

    <!-- Golden Energy Point where Thumbs Meet -->
    <circle cx="160" cy="134" r="17" fill="url(#energyPoint)"/>
    <circle cx="160" cy="134" r="4.2" fill="#FFF8E2" stroke="${GOLD}" stroke-width="1.4"/>
  `,

  // 4. ABHAYA MUDRA: Right hand raised upright, open palm facing straight forward
  abhaya: `
    <!-- Radiant Sunburst / Dharma Halo -->
    <circle cx="160" cy="155" r="122" fill="url(#goldHalo)"/>
    <circle cx="160" cy="155" r="96" fill="none" stroke="${GOLD}" stroke-width="1" opacity="0.5"/>
    <circle cx="160" cy="155" r="110" fill="none" stroke="${SOFT_GOLD}" stroke-width="1" stroke-dasharray="2 6" opacity="0.7"/>
    <g stroke="${GOLD}" stroke-width="1" opacity="0.4">
      <line x1="160" y1="36" x2="160" y2="54"/>
      <line x1="160" y1="256" x2="160" y2="274"/>
      <line x1="42" y1="155" x2="60" y2="155"/>
      <line x1="260" y1="155" x2="278" y2="155"/>
      <line x1="76" y1="71" x2="89" y2="84"/>
      <line x1="244" y1="71" x2="231" y2="84"/>
      <line x1="76" y1="239" x2="89" y2="226"/>
      <line x1="244" y1="239" x2="231" y2="226"/>
    </g>

    <g stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <!-- Full Raised Right Hand Open Palm -->
      <path d="
        M124 278
        L124 238
        C106 226 98 204 98 182
        C98 164 102 146 108 134
        C112 126 122 128 122 138
        L122 162
        L122 86
        C122 73 138 73 138 86
        L138 144
        L142 66
        C142 52 159 52 159 66
        L159 142
        L164 74
        C164 61 180 61 180 74
        L180 146
        L185 96
        C185 84 200 84 200 96
        L200 184
        C200 212 188 232 174 242
        L174 278
      " fill="url(#skinFill)"/>

      <!-- Natural Palm Creases -->
      <path d="M126 164 C144 166 166 164 188 156" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.4"/>
      <path d="M124 182 C142 184 162 188 180 198" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.4"/>
      <path d="M122 174 C138 186 144 206 142 226" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.35"/>

      <!-- Subtle Wrist Line -->
      <path d="M124 278 C140 283 158 283 174 278" fill="none" stroke="${GOLD}" stroke-width="1.5" opacity="0.7"/>
    </g>

    <!-- Sacred Dharma Wheel Emblem in Center of Palm -->
    <g transform="translate(154, 194)" opacity="0.85">
      <circle cx="0" cy="0" r="18" fill="url(#energyPoint)"/>
      <circle cx="0" cy="0" r="11" fill="none" stroke="${GOLD}" stroke-width="1.3"/>
      <circle cx="0" cy="0" r="3" fill="${GOLD}"/>
      <g stroke="${GOLD}" stroke-width="1">
        <line x1="0" y1="-11" x2="0" y2="11"/>
        <line x1="-11" y1="0" x2="11" y2="0"/>
        <line x1="-7.8" y1="-7.8" x2="7.8" y2="7.8"/>
        <line x1="7.8" y1="-7.8" x2="-7.8" y2="7.8"/>
      </g>
    </g>
  `,

  // 5. PRANA MUDRA: Ring & Little fingertips touch Thumb; Index & Middle fingers extended upward
  prana: `
    <!-- Vital Botanical Halo -->
    <circle cx="160" cy="155" r="118" fill="url(#goldHalo)"/>
    <circle cx="160" cy="155" r="98" fill="none" stroke="${SOFT_GOLD}" stroke-width="1" stroke-dasharray="3 5" opacity="0.75"/>
    <path d="M160 44 C172 64 172 80 160 94 C148 80 148 64 160 44 Z" fill="none" stroke="${GOLD}" stroke-width="1" opacity="0.4"/>

    <g stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <!-- Index Finger (extended upright) -->
      <path d="M118 168 L112 78 C111 65 127 64 128 77 L136 160" fill="url(#skinFill)"/>
      <!-- Middle Finger (extended upright, tallest) -->
      <path d="M138 160 L140 62 C140 49 157 49 157 62 L158 158" fill="url(#skinFill)"/>

      <!-- Palm Base & Wrist -->
      <path d="M114 278 L114 234 C102 218 98 196 104 174 C112 156 138 150 166 154 C194 158 212 178 212 204 C212 228 196 244 178 252 L176 278" fill="url(#skinFill)"/>

      <!-- Ring Finger curled inward to meet Thumb -->
      <path d="M164 154 C174 128 192 122 198 136 C203 148 194 168 178 182 C170 188 160 186 158 178 C156 170 164 164 172 158 C178 153 182 146 179 142 C176 139 170 144 166 156" fill="url(#skinFill)"/>

      <!-- Little Finger curled beside Ring Finger to meet Thumb -->
      <path d="M188 166 C204 148 218 150 218 164 C218 178 202 194 182 196 C174 197 168 192 170 184 C173 176 184 176 192 172 C199 169 201 164 198 162" fill="url(#skinShade)"/>

      <!-- Thumb reaching across from left to touch Ring & Little fingertips -->
      <path d="M110 226 C92 212 90 186 106 174 C122 162 146 168 168 178 C178 183 177 195 166 196 C148 197 132 192 122 198 C114 203 114 214 122 222" fill="url(#skinShade)"/>

      <path d="M114 278 C134 284 158 284 176 278" fill="none" stroke="${GOLD}" stroke-width="1.5" opacity="0.7"/>
    </g>

    <!-- Energy Seal Point where Thumb, Ring & Little meet -->
    <circle cx="171" cy="186" r="18" fill="url(#energyPoint)"/>
    <circle cx="171" cy="186" r="4.2" fill="#FFF8E2" stroke="${GOLD}" stroke-width="1.4"/>
  `,

  // 6. APANA MUDRA: Middle & Ring fingertips touch Thumb; Index & Little finger extended
  apana: `
    <!-- Purifying Crescent Halo -->
    <circle cx="160" cy="155" r="118" fill="url(#goldHalo)"/>
    <circle cx="160" cy="155" r="98" fill="none" stroke="${SOFT_GOLD}" stroke-width="1" stroke-dasharray="3 5" opacity="0.75"/>
    <path d="M112 68 A68 68 0 0 0 208 68 A56 56 0 0 1 112 68 Z" fill="${GOLD}" opacity="0.22"/>

    <g stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <!-- Index Finger (extended upright on left) -->
      <path d="M116 168 L104 78 C102 65 118 63 120 76 L134 158" fill="url(#skinFill)"/>
      <!-- Little Finger (extended upright on right) -->
      <path d="M192 174 L212 96 C215 84 230 88 227 100 L208 188" fill="url(#skinFill)"/>

      <!-- Palm Base & Wrist -->
      <path d="M116 278 L116 234 C102 218 98 196 105 174 C114 154 142 148 170 154 C196 160 212 180 210 206 C208 228 192 244 176 252 L175 278" fill="url(#skinFill)"/>

      <!-- Middle Finger curled forward to touch Thumb -->
      <path d="M138 154 C140 120 156 114 164 128 C170 140 168 164 156 180 C149 189 138 186 138 176 C138 168 146 160 149 148 C152 138 148 134 145 138 C142 142 141 150 141 158" fill="url(#skinFill)"/>

      <!-- Ring Finger curled alongside Middle Finger to touch Thumb -->
      <path d="M166 154 C174 124 190 122 195 136 C200 150 190 172 174 184 C166 190 156 186 156 178 C156 170 166 164 174 154 C179 147 179 140 176 140" fill="url(#skinShade)"/>

      <!-- Thumb curving across to meet Middle & Ring tips -->
      <path d="M110 226 C92 212 92 186 108 174 C124 162 144 168 158 178 C166 184 164 196 152 196 C138 196 126 192 118 199 C112 205 114 216 122 222" fill="url(#skinShade)"/>

      <path d="M116 278 C136 284 158 284 175 278" fill="none" stroke="${GOLD}" stroke-width="1.5" opacity="0.7"/>
    </g>

    <!-- Energy Seal Point where Thumb, Middle & Ring meet -->
    <circle cx="157" cy="184" r="18" fill="url(#energyPoint)"/>
    <circle cx="157" cy="184" r="4.2" fill="#FFF8E2" stroke="${GOLD}" stroke-width="1.4"/>
  `,

  // 7. PADMA MUDRA: Bases of palms, thumbs & little fingers touching; middle three fingers bloom open like a lotus
  padma: `
    <!-- Blooming Lotus Sacred Halo -->
    <circle cx="160" cy="158" r="122" fill="url(#goldHalo)"/>
    <circle cx="160" cy="158" r="102" fill="none" stroke="${SOFT_GOLD}" stroke-width="1" stroke-dasharray="2 5" opacity="0.75"/>
    <!-- Delicate botanical lotus crown behind -->
    <path d="M160 54 C146 84 146 112 160 132 C174 112 174 84 160 54 Z" fill="none" stroke="${GOLD}" stroke-width="1.1" opacity="0.5"/>
    <path d="M160 136 C126 114 102 88 94 64 C118 76 142 98 160 136 Z" fill="none" stroke="${GOLD}" stroke-width="1" opacity="0.4"/>
    <path d="M160 136 C194 114 218 88 226 64 C202 76 178 98 160 136 Z" fill="none" stroke="${GOLD}" stroke-width="1" opacity="0.4"/>

    <g stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <!-- Back blooming fingers (left side: ring, middle, index fanned outward) -->
      <path d="M132 186 C108 158 84 128 68 106 C61 96 72 86 81 96 C98 116 118 144 138 172" fill="url(#skinFill)"/>
      <path d="M142 174 C122 138 104 102 96 78 C91 66 105 61 110 74 C120 98 134 132 148 166" fill="url(#skinFill)"/>
      <path d="M150 170 C138 132 130 98 128 74 C127 62 141 61 142 74 C144 98 150 132 156 168" fill="url(#skinFill)"/>

      <!-- Back blooming fingers (right side: index, middle, ring fanned outward) -->
      <path d="M170 170 C182 132 190 98 192 74 C193 62 179 61 178 74 C176 98 170 132 164 168" fill="url(#skinFill)"/>
      <path d="M178 174 C198 138 216 102 224 78 C229 66 215 61 210 74 C200 98 186 132 172 166" fill="url(#skinFill)"/>
      <path d="M188 186 C212 158 236 128 252 106 C259 96 248 86 239 96 C222 116 202 144 182 172" fill="url(#skinFill)"/>

      <!-- Cupped Palm Bases touching at bottom -->
      <path d="M120 276 L126 242 C106 226 98 202 108 182 C122 168 144 176 160 198 C176 176 198 168 212 182 C222 202 214 226 194 242 L200 276" fill="url(#skinFill)"/>

      <!-- Thumbs touching along front center -->
      <path d="M160 238 C144 224 134 198 138 172 C141 154 154 152 160 166 C166 152 179 154 182 172 C186 198 176 224 160 238 Z" fill="url(#skinShade)"/>
      <line x1="160" y1="166" x2="160" y2="238" stroke="${INK}" stroke-width="1.6"/>

      <path d="M120 276 C142 282 178 282 200 276" fill="none" stroke="${GOLD}" stroke-width="1.5" opacity="0.7"/>
    </g>

    <!-- Luminous Heart of the Lotus -->
    <circle cx="160" cy="148" r="20" fill="url(#energyPoint)"/>
    <circle cx="160" cy="148" r="4.5" fill="#FFF8E2" stroke="${GOLD}" stroke-width="1.4"/>
  `,

  // 8. BHUMISPARSHA MUDRA: Right hand draped downward, palm inward, fingers gently touching the Earth
  bhumisparsha: `
    <!-- Grounded Earth & Bodhi Halo -->
    <circle cx="160" cy="152" r="118" fill="url(#goldHalo)"/>
    <circle cx="160" cy="152" r="98" fill="none" stroke="${SOFT_GOLD}" stroke-width="1" stroke-dasharray="3 5" opacity="0.7"/>

    <!-- Stylized Earth & Lotus Pedestal Line at Bottom -->
    <path d="M46 256 C96 246 224 246 274 256" fill="none" stroke="${GOLD}" stroke-width="1.8" opacity="0.85"/>
    <path d="M72 266 C116 258 204 258 248 266" fill="none" stroke="${SOFT_GOLD}" stroke-width="1.1" opacity="0.6"/>
    <!-- Subtle earth ripples where fingertips touch -->
    <ellipse cx="158" cy="252" rx="34" ry="7" fill="none" stroke="${GOLD}" stroke-width="1" opacity="0.55"/>
    <ellipse cx="158" cy="252" rx="54" ry="11" fill="none" stroke="${SOFT_GOLD}" stroke-width="0.9" stroke-dasharray="3 4" opacity="0.45"/>

    <g stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <!-- Forearm descending gracefully from top-right -->
      <path d="M140 42 L136 94 C122 108 118 132 122 154 L126 224 C126 235 140 235 140 224 L142 174 L144 238 C144 250 159 250 159 238 L160 176 L163 234 C163 246 178 246 178 234 L178 176 L182 218 C182 229 196 229 196 218 L194 142 C194 118 188 100 178 88 L178 42" fill="url(#skinFill)"/>

      <!-- Back-of-hand subtle knuckle & tendon lines (palm faces inward) -->
      <path d="M132 156 C148 152 170 152 186 156" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.35"/>
      <path d="M148 108 L151 148" fill="none" stroke="${INK}" stroke-width="1.1" opacity="0.28"/>
      <path d="M164 108 L166 148" fill="none" stroke="${INK}" stroke-width="1.1" opacity="0.28"/>

      <!-- Thumb tucked softly on the inner side -->
      <path d="M122 126 C110 138 108 158 114 176 C117 184 126 184 126 174 C126 160 126 146 128 136" fill="url(#skinShade)"/>

      <!-- Wrist ornament line -->
      <path d="M140 46 C154 50 166 50 178 46" fill="none" stroke="${GOLD}" stroke-width="1.5" opacity="0.7"/>
    </g>

    <!-- Grounding Energy Glow where fingertips touch the Earth -->
    <circle cx="152" cy="248" r="18" fill="url(#energyPoint)"/>
    <circle cx="152" cy="248" r="4.2" fill="#FFF8E2" stroke="${GOLD}" stroke-width="1.4"/>
  `
};

/**
 * Interactive Five Elements (Pancha Mahabhuta) Hand SVG.
 * Each finger group carries data-element="fire|air|space|earth|water"
 * so users can click or hover directly on the illustration.
 */
export function getElementsHandSVG() {
  return `
    <svg class="elements-hand-svg" viewBox="0 0 380 390" role="img" aria-label="Interactive hand diagram mapping each of the five fingers to its corresponding element: thumb to Fire, index finger to Air, middle finger to Space, ring finger to Earth, and little finger to Water." xmlns="http://www.w3.org/2000/svg">
      <title>The Five Fingers and Five Elements (Pancha Mahabhuta)</title>
      ${SHARED_DEFS}
      <!-- Sacred Circle Background -->
      <circle cx="194" cy="210" r="150" fill="url(#goldHalo)"/>
      <circle cx="194" cy="210" r="134" fill="none" stroke="${SOFT_GOLD}" stroke-width="1" stroke-dasharray="3 6" opacity="0.65"/>

      <!-- Palm Base -->
      <path d="M142 356 L142 308 C118 292 106 266 112 232 C118 198 148 180 194 180 C240 180 264 206 262 248 C260 282 242 302 222 312 L222 356 Z" fill="url(#skinFill)" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M150 232 C176 238 206 236 238 224" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.32"/>
      <path d="M144 256 C172 262 198 272 218 290" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.32"/>

      <!-- THUMB = FIRE (Agni) -->
      <g class="finger-node" data-element="fire" tabindex="0" role="button" aria-label="Thumb: Fire element (Agni)">
        <path class="finger-shape" d="M126 276 C94 254 74 222 72 196 C70 176 92 170 102 186 C112 204 126 226 140 242" fill="url(#skinFill)" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="finger-dot" cx="84" cy="184" r="12" fill="#B84A32"/>
        <text x="84" y="188" text-anchor="middle" fill="#FFFDF8" font-size="10" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">I</text>
        <text x="42" y="160" text-anchor="middle" fill="#B84A32" font-size="12" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">FIRE</text>
        <text x="42" y="174" text-anchor="middle" fill="#5C5347" font-size="10.5" font-style="italic" font-family="Cormorant Garamond, Georgia, serif">Agni</text>
      </g>

      <!-- INDEX FINGER = AIR (Vayu) -->
      <g class="finger-node" data-element="air" tabindex="0" role="button" aria-label="Index finger: Air element (Vayu)">
        <path class="finger-shape" d="M138 206 L126 98 C124 81 149 78 151 96 L164 192" fill="url(#skinFill)" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="finger-dot" cx="137" cy="92" r="12" fill="#4B7487"/>
        <text x="137" y="96" text-anchor="middle" fill="#FFFDF8" font-size="10" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">II</text>
        <text x="116" y="54" text-anchor="middle" fill="#4B7487" font-size="12" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">AIR</text>
        <text x="116" y="68" text-anchor="middle" fill="#5C5347" font-size="10.5" font-style="italic" font-family="Cormorant Garamond, Georgia, serif">Vayu</text>
      </g>

      <!-- MIDDLE FINGER = SPACE (Akasha) -->
      <g class="finger-node" data-element="space" tabindex="0" role="button" aria-label="Middle finger: Space element (Akasha)">
        <path class="finger-shape" d="M170 190 L174 66 C175 49 200 49 200 66 L198 188" fill="url(#skinFill)" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="finger-dot" cx="187" cy="60" r="12" fill="#6C5682"/>
        <text x="187" y="64" text-anchor="middle" fill="#FFFDF8" font-size="10" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">III</text>
        <text x="187" y="24" text-anchor="middle" fill="#6C5682" font-size="12" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">SPACE</text>
        <text x="187" y="38" text-anchor="middle" fill="#5C5347" font-size="10.5" font-style="italic" font-family="Cormorant Garamond, Georgia, serif">Akasha</text>
      </g>

      <!-- RING FINGER = EARTH (Prithvi) -->
      <g class="finger-node" data-element="earth" tabindex="0" role="button" aria-label="Ring finger: Earth element (Prithvi)">
        <path class="finger-shape" d="M204 192 L222 86 C225 69 249 73 246 90 L228 202" fill="url(#skinFill)" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="finger-dot" cx="235" cy="84" r="12" fill="#8D6E3B"/>
        <text x="235" y="88" text-anchor="middle" fill="#FFFDF8" font-size="10" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">IV</text>
        <text x="262" y="50" text-anchor="middle" fill="#8D6E3B" font-size="12" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">EARTH</text>
        <text x="262" y="64" text-anchor="middle" fill="#5C5347" font-size="10.5" font-style="italic" font-family="Cormorant Garamond, Georgia, serif">Prithvi</text>
      </g>

      <!-- LITTLE FINGER = WATER (Jala) -->
      <g class="finger-node" data-element="water" tabindex="0" role="button" aria-label="Little finger: Water element (Jala)">
        <path class="finger-shape" d="M234 214 L268 134 C274 119 296 128 290 144 L256 236" fill="url(#skinFill)" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="finger-dot" cx="281" cy="134" r="12" fill="#3B6F6C"/>
        <text x="281" y="138" text-anchor="middle" fill="#FFFDF8" font-size="10" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">V</text>
        <text x="330" y="114" text-anchor="middle" fill="#3B6F6C" font-size="12" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">WATER</text>
        <text x="330" y="128" text-anchor="middle" fill="#5C5347" font-size="10.5" font-style="italic" font-family="Cormorant Garamond, Georgia, serif">Jala</text>
      </g>
    </svg>
  `;
}
