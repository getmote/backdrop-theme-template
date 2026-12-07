// The picture. One SVG, animated by the CSS in its own <style>. It runs no script and loads nothing.
// Made on backdrop.dev. Keep it under 131,072 characters, keep the subject away from the middle (chat text) and the
// bottom (the message box), and honour prefers-reduced-motion.

export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.g{transform-box:fill-box;transform-origin:center}
.mist{animation:mist 180s steps(720) infinite alternate}
.glow{animation:glow 50s steps(200) infinite alternate}
@keyframes mist{from{transform:translate(-220px,20px)}to{transform:translate(220px,-30px)}}
@keyframes glow{from{transform:scale(.95)}to{transform:scale(1.05) translate(-20px,12px)}}
@media (max-aspect-ratio:1/1){.near{transform:translate(-320px,-60px)}}
@media (prefers-reduced-motion:reduce){.g{animation:none}}
</style>
<defs>
<filter id="fog" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.0011 0.0042" numOctaves="4" seed="7"/>
<feColorMatrix values="1.7 0 0 0 -0.72  1.7 0 0 0 -0.72  1.7 0 0 0 -0.72  0 0 0 0 1"/>
</filter>
<linearGradient id="bandFill" x1="0" y1="0" x2="0" y2="1">
<stop offset=".1" stop-color="#000"/><stop offset=".45" stop-color="#fff"/><stop offset=".75" stop-color="#555"/><stop offset=".92" stop-color="#000"/>
</linearGradient>
<mask id="band" maskUnits="userSpaceOnUse" x="-400" y="0" width="2400" height="1000">
<rect x="-400" y="300" width="2400" height="600" fill="url(#bandFill)"/>
</mask>
<radialGradient id="soft">
<stop offset="0" stop-color="#9a9a9a"/><stop offset=".3" stop-color="#5c5c5c"/><stop offset=".62" stop-color="#1c1c1c"/><stop offset=".88" stop-color="#000"/>
</radialGradient>
<pattern id="bayer" width="12" height="12" patternUnits="userSpaceOnUse">
<rect x="0" y="0" width="3" height="3" fill="#020202"/><rect x="3" y="0" width="3" height="3" fill="#1b1b1b"/>
<rect x="6" y="0" width="3" height="3" fill="#080808"/><rect x="9" y="0" width="3" height="3" fill="#212121"/>
<rect x="0" y="3" width="3" height="3" fill="#282828"/><rect x="3" y="3" width="3" height="3" fill="#0e0e0e"/>
<rect x="6" y="3" width="3" height="3" fill="#2e2e2e"/><rect x="9" y="3" width="3" height="3" fill="#151515"/>
<rect x="0" y="6" width="3" height="3" fill="#0b0b0b"/><rect x="3" y="6" width="3" height="3" fill="#252525"/>
<rect x="6" y="6" width="3" height="3" fill="#050505"/><rect x="9" y="6" width="3" height="3" fill="#1e1e1e"/>
<rect x="0" y="9" width="3" height="3" fill="#313131"/><rect x="3" y="9" width="3" height="3" fill="#181818"/>
<rect x="6" y="9" width="3" height="3" fill="#2b2b2b"/><rect x="9" y="9" width="3" height="3" fill="#121212"/>
</pattern>
<filter id="dither" filterUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1000" color-interpolation-filters="sRGB">
<feComponentTransfer>
<feFuncR type="discrete" tableValues="0.020 0.043 0.090 0.184 0.659"/>
<feFuncG type="discrete" tableValues="0.027 0.086 0.196 0.384 0.835"/>
<feFuncB type="discrete" tableValues="0.039 0.125 0.267 0.455 0.796"/>
<feFuncA type="discrete" tableValues="1"/>
</feComponentTransfer>
</filter>
</defs>
<g filter="url(#dither)" style="isolation:isolate">
<rect width="1600" height="1000" fill="#000"/>
<g mask="url(#band)" style="mix-blend-mode:plus-lighter"><g class="g mist"><rect x="-400" y="200" width="2400" height="800" filter="url(#fog)"/></g></g>
<g class="near" style="mix-blend-mode:plus-lighter"><ellipse class="g glow" cx="1320" cy="150" rx="520" ry="400" fill="url(#soft)"/></g>
<rect width="1600" height="1000" fill="url(#bayer)" style="mix-blend-mode:plus-lighter"/>
</g>
</svg>`
