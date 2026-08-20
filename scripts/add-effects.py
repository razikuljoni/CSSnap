import re

with open('/home/z/my-project/src/lib/css-effects-data.ts', 'r') as f:
    content = f.read()

new_effects = '''
  // ========== ADVANCED ANIMATIONS ==========
  {
    id: "anim-morph",
    name: "Shape Morph",
    category: "animation",
    description: "A smooth border-radius morphing animation that continuously transforms a square into a blob and back, creating an organic, fluid shape-shifting effect.",
    cssCode: `.morph-blob {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #f093fb, #f5576c);
  animation: morphBlob 8s ease-in-out infinite;
}

@keyframes morphBlob {
  0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  25% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
  50% { border-radius: 50% 60% 30% 60% / 30% 60% 70% 40%; }
  75% { border-radius: 60% 30% 60% 40% / 60% 40% 30% 70%; }
}`,
    htmlPreview: `<div style="display:flex;align-items:center;justify-content:center;gap:24px;padding:20px"><div class="morph-blob"></div><div class="morph-blob" style="width:60px;height:60px;background:linear-gradient(135deg,#4facfe,#00f2fe);animation-delay:-3s"></div></div>`,
    tags: ["morph", "blob", "border-radius", "organic"],
  },
  {
    id: "anim-stagger",
    name: "Stagger Fade In",
    category: "animation",
    description: "A staggered entrance animation where child elements fade in sequentially with delay, perfect for list items, grid layouts, and step-by-step reveals.",
    cssCode: `.stagger-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.stagger-item {
  padding: 10px 16px;
  border-radius: 8px;
  background: #f0fdf4;
  border-left: 3px solid #10b981;
  opacity: 0;
  transform: translateX(-20px);
  animation: staggerFadeIn 0.5s ease forwards;
}

.stagger-item:nth-child(1) { animation-delay: 0.1s; }
.stagger-item:nth-child(2) { animation-delay: 0.2s; }
.stagger-item:nth-child(3) { animation-delay: 0.3s; }
.stagger-item:nth-child(4) { animation-delay: 0.4s; }

@keyframes staggerFadeIn {
  to { opacity: 1; transform: translateX(0); }
}`,
    htmlPreview: `<div class="stagger-list" style="max-width:220px"><div class="stagger-item">First item</div><div class="stagger-item">Second item</div><div class="stagger-item">Third item</div><div class="stagger-item">Fourth item</div></div>`,
    tags: ["stagger", "sequential", "list", "entrance"],
  },
  {
    id: "anim-orbit",
    name: "Orbit Animation",
    category: "animation",
    description: "A celestial orbit animation where smaller elements revolve around a central point, ideal for loading indicators and decorative visual elements.",
    cssCode: `.orbit-container {
  position: relative;
  width: 120px;
  height: 120px;
}

.orbit-center {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 20px;
  height: 20px;
  margin: -10px 0 0 -10px;
  background: #6366f1;
  border-radius: 50%;
  box-shadow: 0 0 12px rgba(99, 102, 241, 0.5);
}

.orbit-ring {
  position: absolute;
  inset: 0;
  border: 1px dashed #e5e7eb;
  border-radius: 50%;
  animation: orbitSpin 4s linear infinite;
}

.orbit-ring::before {
  content: '';
  position: absolute;
  top: -5px;
  left: 50%;
  margin-left: -5px;
  width: 10px;
  height: 10px;
  background: #f59e0b;
  border-radius: 50%;
  box-shadow: 0 0 8px rgba(245, 158, 11, 0.6);
}

.orbit-ring-2 {
  inset: 15px;
  border-color: #e5e7eb80;
  animation-duration: 3s;
  animation-direction: reverse;
}

.orbit-ring-2::before {
  background: #10b981;
  width: 8px;
  height: 8px;
  top: -4px;
  margin-left: -4px;
  box-shadow: 0 0 8px rgba(16, 185, 129, 0.6);
}

@keyframes orbitSpin {
  to { transform: rotate(360deg); }
}`,
    htmlPreview: `<div style="display:flex;align-items:center;justify-content:center;padding:20px"><div class="orbit-container"><div class="orbit-center"></div><div class="orbit-ring"></div><div class="orbit-ring orbit-ring-2"></div></div></div>`,
    tags: ["orbit", "spin", "loading", "decorative"],
  },
  // ========== ADVANCED HOVER ==========
  {
    id: "hover-magnetic",
    name: "Magnetic Button",
    category: "hover",
    description: "A magnetic attraction effect where the button content subtly follows the cursor position on hover, creating an engaging interactive feel.",
    cssCode: `.magnetic-btn {
  position: relative;
  padding: 14px 32px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: white;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.magnetic-btn:hover {
  box-shadow: 0 10px 30px rgba(99, 102, 241, 0.4);
}

.magnetic-btn span {
  display: inline-block;
  transition: transform 0.3s ease;
}

.magnetic-btn:hover span {
  transform: scale(1.05);
}

/* JS for full magnetic effect:
   btn.addEventListener('mousemove', (e) => {
     const r = btn.getBoundingClientRect();
     const x = e.clientX - r.left - r.width/2;
     const y = e.clientY - r.top - r.height/2;
     btn.style.transform = 'translate(' + x*0.3 + 'px,' + y*0.3 + 'px)';
   });
   btn.addEventListener('mouseleave', () => btn.style.transform = '');
*/`,
    htmlPreview: `<button class="magnetic-btn" onmousemove="const r=this.getBoundingClientRect();const x=event.clientX-r.left-r.width/2;const y=event.clientY-r.top-r.height/2;this.style.transform='translate('+x*0.3+'px,'+y*0.3+'px)'" onmouseleave="this.style.transform=''" style="outline:none;border:none"><span>Magnetic</span></button>`,
    tags: ["magnetic", "cursor", "interactive", "button"],
  },
  {
    id: "hover-reveal",
    name: "Content Reveal",
    category: "hover",
    description: "A card overlay effect where hidden content smoothly reveals from the bottom on hover, combining opacity and transform transitions.",
    cssCode: `.reveal-card {
  position: relative;
  width: 200px;
  height: 140px;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
}

.reveal-card-bg {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
}

.reveal-card-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px;
  background: linear-gradient(transparent, rgba(0,0,0,0.8));
  color: white;
  transform: translateY(60%);
  opacity: 0;
  transition: transform 0.4s ease, opacity 0.4s ease;
}

.reveal-card:hover .reveal-card-overlay {
  transform: translateY(0);
  opacity: 1;
}`,
    htmlPreview: `<div class="reveal-card"><div class="reveal-card-bg">Hover Me</div><div class="reveal-card-overlay"><strong>Hidden Content</strong><p style="font-size:12px;opacity:0.8;margin:4px 0 0">Revealed on hover</p></div></div>`,
    tags: ["reveal", "overlay", "card", "transition"],
  },
  {
    id: "hover-distort",
    name: "Glitch Hover",
    category: "hover",
    description: "A CSS-only glitch distortion effect using pseudo-elements with color offsets that activate on hover, creating a cyberpunk-style visual glitch.",
    cssCode: `.glitch-box {
  position: relative;
  padding: 24px 40px;
  background: #1f2937;
  color: #e5e7eb;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.glitch-box::before,
.glitch-box::after {
  content: 'GLITCH';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-weight: 700;
  font-size: 18px;
  opacity: 0;
  border-radius: 4px;
  pointer-events: none;
}

.glitch-box::before { color: #ff00ff; z-index: -1; }
.glitch-box::after { color: #00ffff; z-index: -2; }

.glitch-box:hover::before {
  opacity: 0.8;
  animation: glitchTop 0.3s ease;
  transform: translate(calc(-50% + 3px), calc(-50% - 3px));
}

.glitch-box:hover::after {
  opacity: 0.8;
  animation: glitchBottom 0.3s ease;
  transform: translate(calc(-50% - 3px), calc(-50% + 3px));
}

@keyframes glitchTop {
  0% { transform: translate(-50%, -50%); }
  25% { transform: translate(calc(-50% - 4px), calc(-50% + 2px)); }
  50% { transform: translate(calc(-50% + 4px), calc(-50% - 2px)); }
  75% { transform: translate(calc(-50% - 2px), calc(-50% + 4px)); }
  100% { transform: translate(calc(-50% + 3px), calc(-50% - 3px)); }
}

@keyframes glitchBottom {
  0% { transform: translate(-50%, -50%); }
  25% { transform: translate(calc(-50% + 4px), calc(-50% - 2px)); }
  50% { transform: translate(calc(-50% - 4px), calc(-50% + 2px)); }
  75% { transform: translate(calc(-50% + 2px), calc(-50% - 4px)); }
  100% { transform: translate(calc(-50% - 3px), calc(-50% + 3px)); }
}`,
    htmlPreview: `<div style="display:flex;align-items:center;justify-content:center;padding:20px"><div class="glitch-box" style="text-align:center"><strong style="font-size:18px">GLITCH</strong></div></div>`,
    tags: ["glitch", "distort", "hover", "cyberpunk"],
  },
  // ========== ADVANCED GRADIENTS ==========
  {
    id: "grad-conic",
    name: "Conic Gradient",
    category: "gradient",
    description: "A conic gradient that transitions through colors in a circular sweep, creating unique pie-chart-like radial color patterns with an animated spinning variant.",
    cssCode: `@property --angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}

.gradient-conic {
  background: conic-gradient(
    from 0deg,
    #f59e0b, #ef4444, #ec4899, #8b5cf6, #3b82f6, #10b981, #f59e0b
  );
  border-radius: 50%;
  width: 120px;
  height: 120px;
  position: relative;
}

.gradient-conic::after {
  content: '';
  position: absolute;
  inset: 15%;
  background: #ffffff;
  border-radius: 50%;
}

.gradient-conic-spin {
 animation: conicSpin 4s linear infinite;
}

@keyframes conicSpin {
  to { --angle: 360deg; }
}`,
    htmlPreview: `<div style="display:flex;align-items:center;justify-content:center;gap:24px;padding:20px"><div class="gradient-conic"></div><div class="gradient-conic gradient-conic-spin" style="--angle:0deg"></div></div>`,
    tags: ["conic", "circular", "gradient", "animated"],
  },
  // ========== ADVANCED TEXT ==========
  {
    id: "text-gradient-animate",
    name: "Animated Gradient Text",
    category: "text",
    description: "Text with a continuously moving gradient fill created by animating background-position, producing a stunning shimmering rainbow text effect.",
    cssCode: `.gradient-text-animated {
  background: linear-gradient(
    90deg,
    #f59e0b, #ef4444, #ec4899, #8b5cf6, #3b82f6, #10b981, #f59e0b
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: textShine 3s linear infinite;
  font-weight: 800;
}

@keyframes textShine {
  to { background-position: 200% center; }
}`,
    htmlPreview: `<div style="text-align:center;padding:20px"><span class="gradient-text-animated" style="font-size:32px">Shimmer Text</span></div>`,
    tags: ["gradient", "animated", "text", "shimmer"],
  },
  {
    id: "text-scramble",
    name: "Scramble Reveal",
    category: "text",
    description: "A character-by-character reveal with a blur and rotation entrance, giving a techy, hacker-aesthetic decode effect to text content.",
    cssCode: `.scramble-text {
  font-family: monospace;
  font-size: 24px;
  font-weight: 700;
  color: #10b981;
  display: inline-block;
}

.scramble-char {
  display: inline-block;
  opacity: 0;
  animation: charReveal 0.4s ease forwards;
}

.scramble-char:nth-child(1) { animation-delay: 0.05s; }
.scramble-char:nth-child(2) { animation-delay: 0.1s; }
.scramble-char:nth-child(3) { animation-delay: 0.15s; }
.scramble-char:nth-child(4) { animation-delay: 0.2s; }
.scramble-char:nth-child(5) { animation-delay: 0.25s; }
.scramble-char:nth-child(6) { animation-delay: 0.3s; }

@keyframes charReveal {
  0% { opacity: 0; transform: translateY(10px) rotateX(90deg); filter: blur(4px); }
  50% { opacity: 0.6; filter: blur(2px); }
  100% { opacity: 1; transform: translateY(0) rotateX(0deg); filter: blur(0); }
}`,
    htmlPreview: `<div style="text-align:center;padding:24px;background:#0f172a;border-radius:12px"><span class="scramble-text"><span class="scramble-char">D</span><span class="scramble-char">E</span><span class="scramble-char">C</span><span class="scramble-char">O</span><span class="scramble-char">D</span><span class="scramble-char">E</span></span></div>`,
    tags: ["scramble", "decode", "matrix", "tech"],
  },
  // ========== ADVANCED SHADOWS ==========
  {
    id: "shadow-colored",
    name: "Colored Shadows",
    category: "shadow",
    description: "Vibrant colored box-shadows that complement each element's color, adding modern, playful depth effects popular in contemporary UI design.",
    cssCode: `.shadow-colored {
  padding: 20px;
  border-radius: 16px;
  background: #ffffff;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.shadow-emerald {
  box-shadow: 0 10px 30px -5px rgba(16, 185, 129, 0.4);
  border: 1px solid rgba(16, 185, 129, 0.15);
}

.shadow-violet {
  box-shadow: 0 10px 30px -5px rgba(139, 92, 246, 0.4);
  border: 1px solid rgba(139, 92, 246, 0.15);
}

.shadow-amber {
  box-shadow: 0 10px 30px -5px rgba(245, 158, 11, 0.4);
  border: 1px solid rgba(245, 158, 11, 0.15);
}

.shadow-emerald:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -5px rgba(16, 185, 129, 0.5);
}

.shadow-violet:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -5px rgba(139, 92, 246, 0.5);
}

.shadow-amber:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -5px rgba(245, 158, 11, 0.5);
}`,
    htmlPreview: `<div style="display:flex;gap:12px;padding:20px;flex-wrap:wrap;justify-content:center"><div class="shadow-colored shadow-emerald" style="padding:16px 20px;text-align:center"><strong style="color:#10b981">Emerald</strong></div><div class="shadow-colored shadow-violet" style="padding:16px 20px;text-align:center"><strong style="color:#8b5cf6">Violet</strong></div><div class="shadow-colored shadow-amber" style="padding:16px 20px;text-align:center"><strong style="color:#f59e0b">Amber</strong></div></div>`,
    tags: ["shadow", "colored", "depth", "modern"],
  },
  // ========== ADVANCED BORDERS ==========
  {
    id: "border-rotate",
    name: "Rotating Border",
    category: "border",
    description: "A continuously rotating gradient border created by spinning a conic gradient behind the element with an inner mask, producing a stunning animated frame.",
    cssCode: `@property --border-angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}

.border-rotate {
  position: relative;
  padding: 24px;
  border-radius: 12px;
  background: #ffffff;
  z-index: 0;
}

.border-rotate::before {
  content: '';
  position: absolute;
  inset: -3px;
  border-radius: 14px;
  background: conic-gradient(
    from var(--border-angle),
    #f59e0b, #ef4444, #ec4899, #8b5cf6, #3b82f6, #10b981, #f59e0b
  );
  z-index: -2;
  animation: borderRotate 4s linear infinite;
}

.border-rotate::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 12px;
  background: #ffffff;
  z-index: -1;
}

@keyframes borderRotate {
  to { --border-angle: 360deg; }
}`,
    htmlPreview: `<div class="border-rotate" style="text-align:center"><strong>Rotating Border</strong><br><span style="color:#6b7280;font-size:14px">Animated conic frame</span></div>`,
    tags: ["border", "rotate", "conic", "animated"],
  },
  // ========== ADVANCED LOADING ==========
  {
    id: "load-wave",
    name: "Wave Loader",
    category: "loading",
    description: "A smooth wave animation with bars that rise and fall in sequence, creating a visually pleasing audio-visualization style loading indicator.",
    cssCode: `.wave-loader {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 40px;
}

.wave-bar {
  width: 5px;
  height: 10px;
  background: linear-gradient(to top, #10b981, #34d399);
  border-radius: 3px;
  animation: waveBar 1.2s ease-in-out infinite;
}

.wave-bar:nth-child(1) { animation-delay: 0s; }
.wave-bar:nth-child(2) { animation-delay: 0.1s; }
.wave-bar:nth-child(3) { animation-delay: 0.2s; }
.wave-bar:nth-child(4) { animation-delay: 0.3s; }
.wave-bar:nth-child(5) { animation-delay: 0.4s; }
.wave-bar:nth-child(6) { animation-delay: 0.5s; }
.wave-bar:nth-child(7) { animation-delay: 0.6s; }

@keyframes waveBar {
  0%, 100% { height: 10px; }
  50% { height: 35px; }
}`,
    htmlPreview: `<div style="display:flex;align-items:center;justify-content:center;padding:24px"><div class="wave-loader"><div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div></div></div>`,
    tags: ["wave", "audio", "bars", "loading"],
  },
  {
    id: "load-dna",
    name: "DNA Helix",
    category: "loading",
    description: "A DNA double-helix style animation where dots orbit in two intertwined spirals, creating a sophisticated scientific loading effect.",
    cssCode: `.dna-loader {
  position: relative;
  width: 60px;
  height: 80px;
}

.dna-dot {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  animation: dnaOrbit 2s ease-in-out infinite;
}

.dna-dot:nth-child(odd) { background: #6366f1; }
.dna-dot:nth-child(even) { background: #f59e0b; }

.dna-dot:nth-child(1) { left: 0; animation-delay: 0s; }
.dna-dot:nth-child(2) { right: 0; animation-delay: 0s; }
.dna-dot:nth-child(3) { left: 0; animation-delay: 0.25s; }
.dna-dot:nth-child(4) { right: 0; animation-delay: 0.25s; }
.dna-dot:nth-child(5) { left: 0; animation-delay: 0.5s; }
.dna-dot:nth-child(6) { right: 0; animation-delay: 0.5s; }

@keyframes dnaOrbit {
  0%, 100% { transform: translateY(0) scale(1); opacity: 1; }
  25% { transform: translateY(20px) scale(0.6); opacity: 0.5; }
  50% { transform: translateY(40px) scale(1); opacity: 1; }
  75% { transform: translateY(60px) scale(0.6); opacity: 0.5; }
}`,
    htmlPreview: `<div style="display:flex;align-items:center;justify-content:center;padding:24px"><div class="dna-loader"><div class="dna-dot"></div><div class="dna-dot"></div><div class="dna-dot"></div><div class="dna-dot"></div><div class="dna-dot"></div><div class="dna-dot"></div></div></div>`,
    tags: ["dna", "helix", "scientific", "loading"],
  },
  // ========== ADVANCED TRANSFORMS ==========
  {
    id: "transform-morph-card",
    name: "Morphing Card",
    category: "transform",
    description: "A card that continuously morphs its border-radius creating an organic, living shape that feels alive, perfect for feature highlights and creative layouts.",
    cssCode: `.morph-card {
  padding: 28px;
  background: linear-gradient(135deg, #1e1b4b, #312e81);
  color: white;
  animation: cardMorph 10s ease-in-out infinite;
}

@keyframes cardMorph {
  0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  25% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
  50% { border-radius: 50% 60% 30% 60% / 30% 60% 70% 40%; }
  75% { border-radius: 60% 30% 60% 40% / 60% 40% 30% 70%; }
}`,
    htmlPreview: `<div style="display:flex;align-items:center;justify-content:center;padding:20px"><div class="morph-card" style="text-align:center;max-width:200px"><strong>Morphing Card</strong><br><span style="opacity:0.7;font-size:13px">Organic shape animation</span></div></div>`,
    tags: ["morph", "card", "organic", "animated"],
  },
  {
    id: "transform-accordion",
    name: "3D Accordion",
    category: "transform",
    description: "A 3D perspective accordion where panels rotate in sequence to reveal content, creating an engaging interactive component for FAQs.",
    cssCode: `.accordion-3d {
  display: flex;
  perspective: 800px;
  gap: 2px;
  height: 120px;
  width: 260px;
}

.accordion-3d-item {
  flex: 1;
  position: relative;
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
  transition: flex 0.5s ease;
}

.accordion-3d-item:hover { flex: 2.5; }

.accordion-3d-item .a-front,
.accordion-3d-item .a-back {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 13px;
  color: white;
  transition: transform 0.5s ease;
  backface-visibility: hidden;
}

.accordion-3d-item .a-back {
  transform: rotateY(180deg);
  font-size: 11px;
  padding: 12px;
  text-align: center;
}

.accordion-3d-item:hover .a-front { transform: rotateY(-180deg); }
.accordion-3d-item:hover .a-back { transform: rotateY(0deg); }

.accordion-3d-item:nth-child(1) .a-front { background: #6366f1; }
.accordion-3d-item:nth-child(1) .a-back { background: #4f46e5; }
.accordion-3d-item:nth-child(2) .a-front { background: #10b981; }
.accordion-3d-item:nth-child(2) .a-back { background: #059669; }
.accordion-3d-item:nth-child(3) .a-front { background: #f59e0b; }
.accordion-3d-item:nth-child(3) .a-back { background: #d97706; }
.accordion-3d-item:nth-child(4) .a-front { background: #ef4444; }
.accordion-3d-item:nth-child(4) .a-back { background: #dc2626; }`,
    htmlPreview: `<div style="display:flex;align-items:center;justify-content:center;padding:20px"><div class="accordion-3d"><div class="accordion-3d-item"><div class="a-front">Tab 1</div><div class="a-back">Details for panel one</div></div><div class="accordion-3d-item"><div class="a-front">Tab 2</div><div class="a-back">Details for panel two</div></div><div class="accordion-3d-item"><div class="a-front">Tab 3</div><div class="a-back">Details for panel three</div></div><div class="accordion-3d-item"><div class="a-front">Tab 4</div><div class="a-back">Details for panel four</div></div></div></div>`,
    tags: ["accordion", "3d", "interactive", "panels"],
  },
  // ========== INTERACTIVE COMPONENTS ==========
  {
    id: "comp-toggle",
    name: "Toggle Switch",
    category: "transform",
    description: "A smooth animated toggle switch with a sliding knob and color transition, providing a clean on/off interaction pattern.",
    cssCode: `.toggle-switch {
  position: relative;
  width: 52px;
  height: 28px;
  border-radius: 14px;
  background: #d1d5db;
  cursor: pointer;
  transition: background 0.3s ease;
}

.toggle-switch.active {
  background: #10b981;
}

.toggle-switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 1px 3px rgba(0,0,0,0.2);
  transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55);
}

.toggle-switch.active .toggle-switch-knob {
  transform: translateX(24px);
}`,
    htmlPreview: `<div style="display:flex;align-items:center;justify-content:center;gap:24px;padding:24px"><div class="toggle-switch active" onclick="this.classList.toggle('active')"><div class="toggle-switch-knob"></div></div><div class="toggle-switch" onclick="this.classList.toggle('active')"><div class="toggle-switch-knob"></div></div></div>`,
    tags: ["toggle", "switch", "interactive", "component"],
  },
  {
    id: "comp-tooltip",
    name: "CSS Tooltip",
    category: "hover",
    description: "A pure CSS tooltip that appears on hover with a smooth fade and slide animation, positioned above the trigger element.",
    cssCode: `.tooltip-wrap {
  position: relative;
  display: inline-block;
}

.tooltip-bubble {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  padding: 6px 12px;
  background: #1f2937;
  color: white;
  font-size: 13px;
  border-radius: 6px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.tooltip-bubble::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 5px solid transparent;
  border-top-color: #1f2937;
}

.tooltip-wrap:hover .tooltip-bubble {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.tooltip-trigger {
  padding: 8px 16px;
  background: #f3f4f6;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s;
}

.tooltip-trigger:hover { background: #e5e7eb; }`,
    htmlPreview: `<div style="display:flex;align-items:center;justify-content:center;gap:24px;padding:24px"><div class="tooltip-wrap"><span class="tooltip-bubble">I appear on hover!</span><span class="tooltip-trigger">Hover me</span></div><div class="tooltip-wrap"><span class="tooltip-bubble">Another tip</span><span class="tooltip-trigger">And me</span></div></div>`,
    tags: ["tooltip", "hover", "component", "pure-css"],
  },
  {
    id: "comp-accordion-css",
    name: "Pure CSS Accordion",
    category: "transform",
    description: "A fully functional accordion built with only CSS using the checkbox hack, with smooth max-height transitions for expanding and collapsing.",
    cssCode: `.css-accordion input[type="checkbox"] {
  display: none;
}

.css-accordion-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  transition: background 0.2s;
}

.css-accordion-label:hover { background: #f3f4f6; }

.css-accordion-label .arrow {
  transition: transform 0.3s ease;
  font-size: 12px;
}

.css-accordion-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.35s ease, padding 0.35s ease;
  padding: 0 16px;
  font-size: 13px;
  color: #6b7280;
  line-height: 1.5;
}

.css-accordion input[type="checkbox"]:checked ~ .css-accordion-content {
  max-height: 120px;
  padding: 12px 16px;
}

.css-accordion input[type="checkbox"]:checked ~ .css-accordion-label .arrow {
  transform: rotate(180deg);
}

.css-accordion input[type="checkbox"]:checked ~ .css-accordion-label {
  background: #f0fdf4;
  border-color: #86efac;
}`,
    htmlPreview: `<div class="css-accordion" style="max-width:240px;display:flex;flex-direction:column;gap:6px"><div><input type="checkbox" id="a1" checked><label class="css-accordion-label" for="a1">Section One <span class="arrow">&#9660;</span></label><div class="css-accordion-content">Content for the first section with details.</div></div><div><input type="checkbox" id="a2"><label class="css-accordion-label" for="a2">Section Two <span class="arrow">&#9660;</span></label><div class="css-accordion-content">Content for the second section with info.</div></div><div><input type="checkbox" id="a3"><label class="css-accordion-label" for="a3">Section Three <span class="arrow">&#9660;</span></label><div class="css-accordion-content">Content for the third section revealed on toggle.</div></div></div>`,
    tags: ["accordion", "pure-css", "checkbox", "component"],
  },
'''

# Replace the closing ];
content = content.rstrip()
if content.endswith('];'):
    content = content[:-3] + ',' + new_effects + '\n];'

with open('/home/z/my-project/src/lib/css-effects-data.ts', 'w') as f:
    f.write(content)

print('Done!')
