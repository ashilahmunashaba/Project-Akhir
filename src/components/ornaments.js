/**
 * Ornamen SVG ringan, dipakai bersama oleh homepage.
 * Semua bersifat dekoratif (aria-hidden) dan tidak menambah dependency.
 */

let ornamentUid = 0;

/**
 * Kupu-kupu translusen untuk wordmark dan fallback WebGL.
 * Sayap bertulang, gradasi pearl/champagne/dusty rose, bukan emoji atau ikon datar.
 */
export function butterflyGlyph(className = "butterfly-glyph") {
  const id = `dearly-butterfly-${(ornamentUid += 1)}`;
  return /* html */ `
    <svg class="${className}" viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${id}-wing" x1="20" y1="30" x2="220" y2="170" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FFFEFC" stop-opacity="0.96" />
          <stop offset="0.46" stop-color="#F5EFE7" stop-opacity="0.88" />
          <stop offset="0.78" stop-color="#E6D6CC" stop-opacity="0.72" />
          <stop offset="1" stop-color="#B9877F" stop-opacity="0.56" />
        </linearGradient>
        <linearGradient id="${id}-body" x1="120" y1="60" x2="120" y2="146" gradientUnits="userSpaceOnUse">
          <stop stop-color="#49362F" />
          <stop offset="1" stop-color="#B9877F" />
        </linearGradient>
        <radialGradient id="${id}-pearl" cx="0" cy="0" r="1" gradientTransform="translate(92 62) rotate(52) scale(34)" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FFFEFC" stop-opacity="0.95" />
          <stop offset="1" stop-color="#F5EFE7" stop-opacity="0.2" />
        </radialGradient>
      </defs>

      <g fill="url(#${id}-wing)" stroke="#B69A73" stroke-opacity="0.68" stroke-width="1.1">
        <path d="M114 86C93 57 54 24 24 30C7 34 13 62 31 81C49 99 79 105 114 96Z" />
        <path d="M126 86C147 57 186 24 216 30C233 34 227 62 209 81C191 99 161 105 126 96Z" />
        <path d="M113 96C86 99 50 119 46 151C43 176 70 186 92 169C105 159 113 134 116 105Z" />
        <path d="M127 96C154 99 190 119 194 151C197 176 170 186 148 169C135 159 127 134 124 105Z" />
      </g>

      <g stroke="#B9877F" stroke-opacity="0.62" stroke-width="0.85" stroke-linecap="round">
        <path d="M113 91C88 70 61 50 27 34" />
        <path d="M113 92C82 82 55 72 18 58" />
        <path d="M113 93C82 96 54 88 30 76" />
        <path d="M127 91C152 70 179 50 213 34" />
        <path d="M127 92C158 82 185 72 222 58" />
        <path d="M127 93C158 96 186 88 210 76" />
        <path d="M114 101C88 112 66 132 49 157" />
        <path d="M114 102C95 124 84 149 75 176" />
        <path d="M126 101C152 112 174 132 191 157" />
        <path d="M126 102C145 124 156 149 165 176" />
      </g>

      <g fill="url(#${id}-pearl)" opacity="0.9">
        <circle cx="63" cy="53" r="6" />
        <circle cx="177" cy="53" r="6" />
        <circle cx="73" cy="139" r="4.5" />
        <circle cx="167" cy="139" r="4.5" />
      </g>

      <path d="M120 74C126 82 127 99 124 116C122 131 121 142 120 150C119 142 118 131 116 116C113 99 114 82 120 74Z" fill="url(#${id}-body)" />
      <ellipse cx="120" cy="86" rx="8" ry="10" fill="#49362F" />
      <circle cx="120" cy="75" r="6" fill="#49362F" />
      <g stroke="#49362F" stroke-width="1.4" stroke-linecap="round" opacity="0.82">
        <path d="M117 72C111 62 104 55 96 51" />
        <path d="M123 72C129 62 136 55 144 51" />
      </g>
      <circle cx="96" cy="51" r="2.4" fill="#B69A73" />
      <circle cx="144" cy="51" r="2.4" fill="#B69A73" />
    </svg>
  `;
}

/** Ranting botanis dengan garis emas tipis dan daun yang sangat lembut. */
export function botanicalSprig(className = "botanical-sprig") {
  return /* html */ `
    <svg class="${className}" viewBox="0 0 120 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M62 198C60 152 60 116 51 82C44 55 49 27 67 4" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
      <path d="M57 158C39 150 28 136 25 118C42 120 54 133 57 158Z" fill="currentColor" opacity="0.38" />
      <path d="M57 158C75 150 86 136 89 118C72 120 60 133 57 158Z" fill="currentColor" opacity="0.26" />
      <path d="M53 126C37 116 29 103 28 88C42 91 51 104 53 126Z" fill="currentColor" opacity="0.34" />
      <path d="M53 126C69 116 77 103 78 88C64 91 55 104 53 126Z" fill="currentColor" opacity="0.22" />
      <path d="M52 94C40 84 35 72 36 59C47 64 53 76 52 94Z" fill="currentColor" opacity="0.3" />
      <path d="M52 94C64 84 69 72 68 59C57 64 51 76 52 94Z" fill="currentColor" opacity="0.22" />
      <path d="M67 4C61 16 60 28 64 40" stroke="currentColor" stroke-width="0.9" stroke-linecap="round" opacity="0.7" />
      <circle cx="67" cy="4" r="2.4" fill="currentColor" opacity="0.75" />
    </svg>
  `;
}

/** Pemisah section: dua garis hairline dengan inti berlian emas. */
export function ornamentalDivider() {
  return /* html */ `
    <div class="ornamental-divider" aria-hidden="true">
      <svg viewBox="0 0 460 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 22H172" stroke="currentColor" stroke-width="1" opacity="0.55" />
        <path d="M288 22H460" stroke="currentColor" stroke-width="1" opacity="0.55" />
        <path d="M230 6L244 22L230 38L216 22L230 6Z" stroke="currentColor" stroke-width="1" />
        <circle cx="230" cy="22" r="2.6" fill="currentColor" />
        <path d="M196 22L206 16L216 22L206 28L196 22Z" fill="currentColor" opacity="0.45" />
        <path d="M244 22L254 16L264 22L254 28L244 22Z" fill="currentColor" opacity="0.45" />
      </svg>
    </div>
  `;
}

/** Sudut bingkai tipis, diposisikan lewat CSS. */
export function cornerFlourish(position = "tl") {
  return /* html */ `
    <svg class="corner-flourish corner-flourish--${position}" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M2 94V2H94" stroke="currentColor" stroke-width="1" />
      <path d="M2 74C24 73 39 58 40 36C40 19 28 7 12 6" stroke="currentColor" stroke-width="0.8" opacity="0.7" />
      <path d="M2 54C15 53 24 45 25 33C25 23 18 15 9 14" stroke="currentColor" stroke-width="0.7" opacity="0.45" />
      <circle cx="10" cy="10" r="2.2" fill="currentColor" />
    </svg>
  `;
}
