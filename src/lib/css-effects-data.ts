export interface CSSEffect {
  id: string;
  name: string;
  category: string;
  description: string;
  cssCode: string;
  htmlPreview: string;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const categories: Category[] = [
  { id: "all", name: "All Effects", icon: "✦", description: "Browse all CSS effects" },
  { id: "hover", name: "Hover Effects", icon: "◎", description: "Interactive hover states for elements" },
  { id: "animation", name: "Animations", icon: "↻", description: "Keyframe animations and motion effects" },
  { id: "gradient", name: "Gradients", icon: "◈", description: "Beautiful gradient backgrounds and overlays" },
  { id: "text", name: "Text Effects", icon: "A", description: "Typography enhancements and text styling" },
  { id: "shadow", name: "Shadows & Depth", icon: "◐", description: "Elevation, shadows, and depth effects" },
  { id: "border", name: "Borders", icon: "□", description: "Creative border and outline styles" },
  { id: "background", name: "Backgrounds", icon: "◇", description: "Pattern and texture backgrounds" },
  { id: "loading", name: "Loading", icon: "◎", description: "Spinners, skeletons, and loading states" },
  { id: "transform", name: "Transforms", icon: "⟳", description: "Scale, rotate, skew, and 3D transforms" },
];

export const cssEffects: CSSEffect[] = [
  // ========== HOVER EFFECTS ==========
  {
    id: "hover-button-fill",
    name: "Button Fill Slide",
    category: "hover",
    description: "A smooth fill animation that slides from left to right on hover, creating an elegant reveal effect for buttons and links.",
    cssCode: `.btn-fill-slide {
  position: relative;
  overflow: hidden;
  padding: 12px 28px;
  border: 2px solid #10b981;
  border-radius: 8px;
  background: transparent;
  color: #10b981;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.4s ease;
}

.btn-fill-slide::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: #10b981;
  transition: left 0.4s ease;
  z-index: -1;
}

.btn-fill-slide:hover {
  color: #ffffff;
}

.btn-fill-slide:hover::before {
  left: 0;
}`,
    htmlPreview: `<button class="btn-fill-slide">Hover Me</button>`,
    tags: ["button", "fill", "slide", "interactive"],
  },
  {
    id: "hover-card-lift",
    name: "Card Lift",
    category: "hover",
    description: "A card component that lifts up with enhanced shadow on hover, giving a sense of depth and interactivity to content blocks.",
    cssCode: `.card-lift {
  padding: 24px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}

.card-lift:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}`,
    htmlPreview: `<div class="card-lift"><h3 style="margin:0 0 8px">Card Title</h3><p style="margin:0;color:#6b7280">Hover to lift this card up with a smooth shadow transition.</p></div>`,
    tags: ["card", "lift", "shadow", "elevation"],
  },
  {
    id: "hover-image-zoom",
    name: "Image Zoom",
    category: "hover",
    description: "A container that smoothly zooms the inner image on hover while keeping the container dimensions fixed, perfect for galleries and product cards.",
    cssCode: `.image-zoom-container {
  overflow: hidden;
  border-radius: 12px;
  width: 200px;
  height: 140px;
}

.image-zoom-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.image-zoom-container:hover img {
  transform: scale(1.15);
}`,
    htmlPreview: `<div class="image-zoom-container"><div style="width:100%;height:100%;background:linear-gradient(135deg,#667eea,#764ba2);display:flex;align-items:center;justify-content:center;color:white;font-weight:600">Image</div></div>`,
    tags: ["image", "zoom", "gallery", "scale"],
  },
  {
    id: "hover-underline-grow",
    name: "Underline Grow",
    category: "hover",
    description: "A text link effect where the underline expands from the center outward on hover, creating a clean and modern link interaction.",
    cssCode: `.underline-grow {
  position: relative;
  text-decoration: none;
  color: #1f2937;
  font-weight: 500;
}

.underline-grow::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 50%;
  width: 0;
  height: 2px;
  background: #10b981;
  transition: width 0.3s ease, left 0.3s ease;
}

.underline-grow:hover::after {
  width: 100%;
  left: 0;
}`,
    htmlPreview: `<a href="#" class="underline-grow" onclick="event.preventDefault()">Hover for underline</a>`,
    tags: ["link", "underline", "text", "grow"],
  },
  {
    id: "hover-glow-pulse",
    name: "Glow Pulse",
    category: "hover",
    description: "A pulsing glow effect that appears on hover, creating a neon-like aura around buttons or interactive elements.",
    cssCode: `.glow-pulse {
  padding: 12px 28px;
  border: none;
  border-radius: 8px;
  background: #10b981;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: box-shadow 0.3s ease;
  animation: none;
}

.glow-pulse:hover {
  animation: glowPulse 1.5s ease-in-out infinite;
}

@keyframes glowPulse {
  0%, 100% { box-shadow: 0 0 5px #10b981, 0 0 10px #10b981; }
  50% { box-shadow: 0 0 20px #10b981, 0 0 40px #10b98180; }
}`,
    htmlPreview: `<button class="glow-pulse">Glow on Hover</button>`,
    tags: ["glow", "neon", "pulse", "button"],
  },
  {
    id: "hover-ripple",
    name: "Ripple Effect",
    category: "hover",
    description: "A Material Design inspired ripple effect that emanates from the click point, providing tactile visual feedback.",
    cssCode: `.ripple-btn {
  position: relative;
  overflow: hidden;
  padding: 12px 28px;
  border: none;
  border-radius: 8px;
  background: #6366f1;
  color: white;
  font-weight: 600;
  cursor: pointer;
}

.ripple-btn .ripple {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  transform: scale(0);
  animation: rippleAnim 0.6s linear;
  pointer-events: none;
}

@keyframes rippleAnim {
  to { transform: scale(4); opacity: 0; }
}

/* JS: on click, create span.ripple at click position,
   set width/height to max(btn.width, btn.height),
   then remove after animation */`,
    htmlPreview: `<button class="ripple-btn" onclick="const r=this.getBoundingClientRect();const s=document.createElement('span');s.className='ripple';s.style.left=(event.clientX-r.left-50)+'px';s.style.top=(event.clientY-r.top-50)+'px';s.style.width=s.style.height='100px';this.appendChild(s);setTimeout(()=>s.remove(),600)">Click for Ripple</button>`,
    tags: ["ripple", "material", "click", "feedback"],
  },

  // ========== ANIMATIONS ==========
  {
    id: "anim-fade-in",
    name: "Fade In",
    category: "animation",
    description: "A clean fade-in animation that smoothly transitions an element from invisible to fully visible, ideal for page load and scroll reveals.",
    cssCode: `.fade-in {
  opacity: 0;
  animation: fadeIn 0.8s ease forwards;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* With upward motion */
.fade-in-up {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease forwards;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}`,
    htmlPreview: `<div class="fade-in-up" style="text-align:center;padding:16px"><strong>Fade In Up</strong><br><span style="color:#6b7280;font-size:14px">Smooth entrance animation</span></div>`,
    tags: ["fade", "entrance", "opacity", "reveal"],
  },
  {
    id: "anim-bounce",
    name: "Bounce In",
    category: "animation",
    description: "A playful bounce animation that scales and slightly overshoots before settling, drawing attention to important elements.",
    cssCode: `.bounce-in {
  animation: bounceIn 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards;
}

@keyframes bounceIn {
  0% { opacity: 0; transform: scale(0.3); }
  50% { opacity: 1; transform: scale(1.05); }
  70% { transform: scale(0.9); }
  100% { opacity: 1; transform: scale(1); }
}`,
    htmlPreview: `<div class="bounce-in" style="text-align:center;padding:20px"><div style="display:inline-block;padding:16px 32px;background:#10b981;color:white;border-radius:12px;font-weight:600">Bounce!</div></div>`,
    tags: ["bounce", "scale", "entrance", "attention"],
  },
  {
    id: "anim-slide-in",
    name: "Slide In Left",
    category: "animation",
    description: "A horizontal slide animation that brings content in from the left side, great for navigation panels and content transitions.",
    cssCode: `.slide-in-left {
  opacity: 0;
  transform: translateX(-40px);
  animation: slideInLeft 0.6s ease forwards;
}

@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-40px); }
  to { opacity: 1; transform: translateX(0); }
}

/* Slide from right */
.slide-in-right {
  opacity: 0;
  transform: translateX(40px);
  animation: slideInRight 0.6s ease forwards;
}

@keyframes slideInRight {
  from { opacity: 0; transform: translateX(40px); }
  to { opacity: 1; transform: translateX(0); }
}`,
    htmlPreview: `<div class="slide-in-left" style="padding:16px 20px;background:#f0fdf4;border-left:4px solid #10b981;border-radius:0 8px 8px 0"><strong>Sliding In</strong><br><span style="color:#6b7280;font-size:14px">Content enters from the left</span></div>`,
    tags: ["slide", "horizontal", "entrance", "transition"],
  },
  {
    id: "anim-pulse",
    name: "Pulse",
    category: "animation",
    description: "A continuous pulsing animation that gently scales an element, perfect for notification badges and status indicators.",
    cssCode: `.pulse {
  display: inline-block;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

/* Pulse ring variant */
.pulse-ring {
  position: relative;
}

.pulse-ring::before {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid #10b981;
  animation: pulseRing 1.5s ease-out infinite;
}

@keyframes pulseRing {
  0% { transform: scale(1); opacity: 1; }
  100% { transform: scale(1.5); opacity: 0; }
}`,
    htmlPreview: `<div style="display:flex;gap:16px;align-items:center;justify-content:center;padding:20px"><div class="pulse" style="width:48px;height:48px;background:#10b981;border-radius:50%"></div><div class="pulse" style="padding:8px 20px;background:#6366f1;color:white;border-radius:8px;font-weight:600">Pulse</div></div>`,
    tags: ["pulse", "attention", "notification", "loop"],
  },
  {
    id: "anim-float",
    name: "Float",
    category: "animation",
    description: "A gentle floating animation that moves elements up and down smoothly, creating a sense of lightness and dynamism.",
    cssCode: `.float {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

/* Float with shadow enhancement */
.float-shadow {
  animation: floatShadow 3s ease-in-out infinite;
}

@keyframes floatShadow {
  0%, 100% { transform: translateY(0); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
  50% { transform: translateY(-12px); box-shadow: 0 20px 30px rgba(0,0,0,0.15); }
}`,
    htmlPreview: `<div style="text-align:center;padding:20px"><div class="float-shadow" style="display:inline-block;width:80px;height:80px;background:linear-gradient(135deg,#f59e0b,#ef4444);border-radius:16px"></div></div>`,
    tags: ["float", "hover", "gentle", "loop"],
  },
  {
    id: "anim-shake",
    name: "Shake",
    category: "animation",
    description: "A horizontal shake animation useful for form validation errors or drawing urgent attention to an element.",
    cssCode: `.shake {
  animation: shake 0.6s cubic-bezier(0.36, 0.07, 0.19, 0.97);
}

@keyframes shake {
  10%, 90% { transform: translateX(-2px); }
  20%, 80% { transform: translateX(4px); }
  30%, 50%, 70% { transform: translateX(-6px); }
  40%, 60% { transform: translateX(6px); }
}`,
    htmlPreview: `<div style="text-align:center;padding:20px"><div class="shake" style="display:inline-block;padding:12px 24px;background:#fef2f2;border:2px solid #fca5a5;border-radius:8px;color:#dc2626;font-weight:600">Shake!</div></div>`,
    tags: ["shake", "error", "validation", "attention"],
  },

  // ========== GRADIENTS ==========
  {
    id: "grad-linear",
    name: "Linear Gradient",
    category: "gradient",
    description: "A smooth multi-color linear gradient that transitions diagonally, perfect for hero sections and card backgrounds.",
    cssCode: `.gradient-linear {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  padding: 24px;
  border-radius: 12px;
  color: white;
}

/* Warm variant */
.gradient-warm {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #fda085 100%);
}

/* Cool variant */
.gradient-cool {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}`,
    htmlPreview: `<div class="gradient-linear" style="text-align:center;padding:28px 20px;border-radius:12px"><strong>Beautiful Gradient</strong><br><span style="opacity:0.85;font-size:14px">135deg multi-color blend</span></div>`,
    tags: ["gradient", "linear", "color", "background"],
  },
  {
    id: "grad-animated",
    name: "Animated Gradient",
    category: "gradient",
    description: "A gradient background that continuously shifts colors using background-position animation, creating a mesmerizing living gradient effect.",
    cssCode: `.gradient-animated {
  background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  background-size: 400% 400%;
  animation: gradientShift 8s ease infinite;
  padding: 24px;
  border-radius: 12px;
  color: white;
}

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}`,
    htmlPreview: `<div class="gradient-animated" style="text-align:center;padding:28px 20px;border-radius:12px"><strong>Animated Gradient</strong><br><span style="opacity:0.9;font-size:14px">Colors shift continuously</span></div>`,
    tags: ["gradient", "animated", "dynamic", "background"],
  },
  {
    id: "grad-text",
    name: "Gradient Text",
    category: "gradient",
    description: "Applies a colorful gradient directly to text using background-clip, creating eye-catching headings and display text.",
    cssCode: `.gradient-text {
  background: linear-gradient(135deg, #667eea, #764ba2, #f093fb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 800;
}

/* Fire variant */
.gradient-text-fire {
  background: linear-gradient(135deg, #f12711, #f5af19);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Ocean variant */
.gradient-text-ocean {
  background: linear-gradient(135deg, #2193b0, #6dd5ed);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}`,
    htmlPreview: `<div style="text-align:center;padding:20px"><span class="gradient-text" style="font-size:32px">Gradient Text</span></div>`,
    tags: ["text", "gradient", "heading", "color"],
  },
  {
    id: "grad-mesh",
    name: "Mesh Gradient",
    category: "gradient",
    description: "A soft, blurred mesh gradient effect using multiple layered radial gradients, popular in modern UI design.",
    cssCode: `.gradient-mesh {
  background:
    radial-gradient(at 40% 20%, #48cae4 0px, transparent 50%),
    radial-gradient(at 80% 0%, #ffd6ff 0px, transparent 50%),
    radial-gradient(at 0% 50%, #a0c4ff 0px, transparent 50%),
    radial-gradient(at 80% 50%, #bdb2ff 0px, transparent 50%),
    radial-gradient(at 0% 100%, #ffc6ff 0px, transparent 50%),
    radial-gradient(at 80% 100%, #caffbf 0px, transparent 50%);
  background-color: #f0f0f0;
  border-radius: 12px;
  padding: 24px;
}

/* Dark variant */
.gradient-mesh-dark {
  background:
    radial-gradient(at 40% 20%, #1a1a2e 0px, transparent 50%),
    radial-gradient(at 80% 0%, #16213e 0px, transparent 50%),
    radial-gradient(at 0% 50%, #0f3460 0px, transparent 50%),
    radial-gradient(at 80% 50%, #533483 0px, transparent 50%);
  background-color: #0a0a0a;
}`,
    htmlPreview: `<div class="gradient-mesh" style="padding:28px 20px;border-radius:12px;text-align:center"><strong style="color:#1a1a2e">Mesh Gradient</strong><br><span style="color:#333;font-size:14px">Soft layered radial gradients</span></div>`,
    tags: ["mesh", "gradient", "radial", "modern"],
  },

  // ========== TEXT EFFECTS ==========
  {
    id: "text-glow",
    name: "Text Glow",
    category: "text",
    description: "Adds a neon glow effect to text using text-shadow, creating a vibrant and attention-grabbing heading style.",
    cssCode: `.text-glow {
  color: #10b981;
  text-shadow: 0 0 10px rgba(16, 185, 129, 0.5), 0 0 20px rgba(16, 185, 129, 0.3), 0 0 40px rgba(16, 185, 129, 0.2);
  font-weight: 700;
}

/* Animated glow */
.text-glow-animated {
  color: #10b981;
  font-weight: 700;
  animation: textGlow 2s ease-in-out infinite alternate;
}

@keyframes textGlow {
  from { text-shadow: 0 0 5px rgba(16, 185, 129, 0.2), 0 0 10px rgba(16, 185, 129, 0.1); }
  to { text-shadow: 0 0 20px rgba(16, 185, 129, 0.6), 0 0 40px rgba(16, 185, 129, 0.4), 0 0 60px rgba(16, 185, 129, 0.2); }
}`,
    htmlPreview: `<div style="text-align:center;padding:24px;background:#0f172a;border-radius:12px"><span class="text-glow" style="font-size:28px">Neon Glow</span></div>`,
    tags: ["glow", "neon", "text-shadow", "heading"],
  },
  {
    id: "text-stroke",
    name: "Text Stroke",
    category: "text",
    description: "Creates outlined text using -webkit-text-stroke, producing a bold typographic effect ideal for display headings.",
    cssCode: `.text-stroke {
  -webkit-text-stroke: 2px #1f2937;
  color: transparent;
  font-weight: 800;
  font-size: 2.5rem;
}

/* Gradient stroke */
.text-stroke-gradient {
  -webkit-text-stroke: 2px transparent;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Double stroke effect */
.text-double-stroke {
  -webkit-text-stroke: 1px #1f2937;
  color: #f9fafb;
  text-shadow: 2px 2px 0 #1f2937;
}`,
    htmlPreview: `<div style="text-align:center;padding:24px"><span class="text-stroke" style="font-size:40px;display:block">Outlined</span></div>`,
    tags: ["stroke", "outline", "typography", "display"],
  },
  {
    id: "text-typewriter",
    name: "Typewriter",
    category: "text",
    description: "A typewriter effect that reveals text character by character with a blinking cursor, great for hero sections and taglines.",
    cssCode: `.typewriter {
  overflow: hidden;
  border-right: 3px solid #1f2937;
  white-space: nowrap;
  animation: typewriter 3s steps(20) forwards, blinkCursor 0.7s step-end infinite;
  width: 0;
}

@keyframes typewriter {
  from { width: 0; }
  to { width: 100%; }
}

@keyframes blinkCursor {
  0%, 100% { border-color: #1f2937; }
  50% { border-color: transparent; }
}`,
    htmlPreview: `<div style="padding:24px;background:#f9fafb;border-radius:12px;overflow:hidden"><span class="typewriter" style="font-size:18px;font-weight:600;display:inline-block">Hello, World!</span></div>`,
    tags: ["typewriter", "typing", "cursor", "animation"],
  },
  {
    id: "text-3d",
    name: "3D Text",
    category: "text",
    description: "Creates a 3D extruded text effect using layered text-shadows, giving headings a bold dimensional appearance.",
    cssCode: `.text-3d {
  color: #ffffff;
  text-shadow:
    0 1px 0 #cccccc,
    0 2px 0 #bbbbbb,
    0 3px 0 #aaaaaa,
    0 4px 0 #999999,
    0 5px 0 #888888,
    0 6px 1px rgba(0, 0, 0, 0.1),
    0 0 5px rgba(0, 0, 0, 0.1),
    0 1px 3px rgba(0, 0, 0, 0.3),
    0 3px 5px rgba(0, 0, 0, 0.2),
    0 5px 10px rgba(0, 0, 0, 0.25),
    0 10px 10px rgba(0, 0, 0, 0.2),
    0 20px 20px rgba(0, 0, 0, 0.15);
  font-weight: 800;
}`,
    htmlPreview: `<div style="text-align:center;padding:24px;background:#2d3748;border-radius:12px"><span class="text-3d" style="font-size:36px">3D Text</span></div>`,
    tags: ["3d", "extrude", "text-shadow", "heading"],
  },

  // ========== SHADOWS & DEPTH ==========
  {
    id: "shadow-neumorphism",
    name: "Neumorphism",
    category: "shadow",
    description: "A soft UI design style using dual box-shadows to create a raised, extruded look from a flat background surface.",
    cssCode: `.neumorphism {
  padding: 24px;
  border-radius: 16px;
  background: #e0e5ec;
  box-shadow:
    8px 8px 16px #b8bec7,
    -8px -8px 16px #ffffff;
}

/* Pressed variant */
.neumorphism-pressed {
  padding: 24px;
  border-radius: 16px;
  background: #e0e5ec;
  box-shadow:
    inset 4px 4px 8px #b8bec7,
    inset -4px -4px 8px #ffffff;
}

/* Dark mode variant */
.neumorphism-dark {
  padding: 24px;
  border-radius: 16px;
  background: #2d3748;
  box-shadow:
    8px 8px 16px #1a202c,
    -8px -8px 16px #40495a;
  color: #e2e8f0;
}`,
    htmlPreview: `<div class="neumorphism" style="text-align:center"><strong>Neumorphism</strong><br><span style="color:#6b7280;font-size:14px">Soft extruded design</span></div>`,
    tags: ["neumorphism", "soft-ui", "shadow", "modern"],
  },
  {
    id: "shadow-glassmorphism",
    name: "Glassmorphism",
    category: "shadow",
    description: "A frosted glass effect using backdrop-filter blur with semi-transparent backgrounds, creating elegant layered UI elements.",
    cssCode: `.glassmorphism {
  padding: 24px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  color: #1f2937;
}

/* Dark glass */
.glass-dark {
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #ffffff;
}`,
    htmlPreview: `<div style="padding:20px;background:linear-gradient(135deg,#667eea,#764ba2);border-radius:16px"><div class="glassmorphism" style="text-align:center"><strong>Glass Effect</strong><br><span style="opacity:0.7;font-size:14px">Frosted glass blur</span></div></div>`,
    tags: ["glass", "frosted", "blur", "modern"],
  },
  {
    id: "shadow-layered",
    name: "Layered Shadows",
    category: "shadow",
    description: "Multiple stacked shadows at varying distances create a more natural, realistic elevation effect compared to a single shadow.",
    cssCode: `.shadow-layered {
  padding: 24px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.07),
    0 4px 8px rgba(0, 0, 0, 0.07),
    0 16px 32px rgba(0, 0, 0, 0.07);
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.shadow-layered:hover {
  transform: translateY(-4px);
  box-shadow:
    0 2px 4px rgba(0, 0, 0, 0.07),
    0 8px 16px rgba(0, 0, 0, 0.07),
    0 24px 48px rgba(0, 0, 0, 0.12);
}`,
    htmlPreview: `<div class="shadow-layered"><strong>Natural Depth</strong><br><span style="color:#6b7280;font-size:14px">Three layers of shadow for realism</span></div>`,
    tags: ["shadow", "layered", "elevation", "depth"],
  },
  {
    id: "shadow-long",
    name: "Long Shadow",
    category: "shadow",
    description: "A flat design-inspired long shadow that extends diagonally from text, creating a dramatic retro-style dimensional effect.",
    cssCode: `.long-shadow {
  color: #ffffff;
  text-shadow:
    1px 1px 0 #a1a1a1,
    2px 2px 0 #9a9a9a,
    3px 3px 0 #939393,
    4px 4px 0 #8c8c8c,
    5px 5px 0 #858585,
    6px 6px 0 #7e7e7e,
    7px 7px 0 #777777,
    8px 8px 0 #707070,
    9px 9px 0 #696969,
    10px 10px 0 #626262,
    11px 11px 20px rgba(0, 0, 0, 0.4);
  font-weight: 800;
  font-size: 2.5rem;
}`,
    htmlPreview: `<div style="text-align:center;padding:24px;background:#3b82f6;border-radius:12px"><span class="long-shadow" style="font-size:36px">Long Shadow</span></div>`,
    tags: ["long-shadow", "flat", "retro", "text-shadow"],
  },

  // ========== BORDERS ==========
  {
    id: "border-gradient",
    name: "Gradient Border",
    category: "border",
    description: "A colorful gradient border using the background-clip technique, allowing multi-color borders on any element.",
    cssCode: `.border-gradient {
  position: relative;
  background: white;
  border-radius: 12px;
  padding: 24px;
}

.border-gradient::before {
  content: '';
  position: absolute;
  inset: -3px;
  border-radius: 14px;
  background: linear-gradient(135deg, #667eea, #764ba2, #f093fb);
  z-index: -1;
}

/* Animated variant */
.border-gradient-animated::before {
  background: linear-gradient(135deg, #667eea, #764ba2, #f093fb, #667eea);
  background-size: 300% 300%;
  animation: borderRotate 4s linear infinite;
}

@keyframes borderRotate {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}`,
    htmlPreview: `<div class="border-gradient"><strong>Gradient Border</strong><br><span style="color:#6b7280;font-size:14px">Using ::before pseudo-element</span></div>`,
    tags: ["border", "gradient", "pseudo-element", "colorful"],
  },
  {
    id: "border-dashed-animated",
    name: "Animated Dashed",
    category: "border",
    description: "An animated dashed border that appears to march around the element, created by animating the background-position of a dashed pattern.",
    cssCode: `.border-animated {
  padding: 24px;
  border-radius: 12px;
  background:
    linear-gradient(#ffffff, #ffffff) padding-box,
    repeating-linear-gradient(90deg, #10b981 0, #10b981 8px, transparent 8px, transparent 16px) border-box;
  border: 3px dashed transparent;
  background-size: 100% 100%, 16px 3px;
  animation: marchingAnts 0.8s linear infinite;
}

@keyframes marchingAnts {
  to { background-position: 100% 100%, 16px 0; }
}`,
    htmlPreview: `<div class="border-animated"><strong>Marching Ants</strong><br><span style="color:#6b7280;font-size:14px">Animated dashed border</span></div>`,
    tags: ["border", "dashed", "animated", "pattern"],
  },
  {
    id: "border-glow",
    name: "Glow Border",
    category: "border",
    description: "A soft glowing border effect using box-shadow, creating a subtle light emission around elements on hover.",
    cssCode: `.border-glow {
  padding: 24px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  background: #ffffff;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.border-glow:hover {
  border-color: #10b981;
  box-shadow:
    0 0 5px rgba(16, 185, 129, 0.3),
    0 0 15px rgba(16, 185, 129, 0.2),
    0 0 30px rgba(16, 185, 129, 0.1);
}`,
    htmlPreview: `<div class="border-glow"><strong>Hover to Glow</strong><br><span style="color:#6b7280;font-size:14px">Subtle light emission on hover</span></div>`,
    tags: ["border", "glow", "hover", "neon"],
  },

  // ========== BACKGROUNDS ==========
  {
    id: "bg-dots",
    name: "Dot Pattern",
    category: "background",
    description: "A clean dot grid pattern using radial-gradient, perfect for design tool interfaces and modern web backgrounds.",
    cssCode: `.bg-dots {
  background-color: #f9fafb;
  background-image: radial-gradient(#d1d5db 1px, transparent 1px);
  background-size: 20px 20px;
  padding: 24px;
  border-radius: 12px;
}

/* Larger dots */
.bg-dots-lg {
  background-color: #f9fafb;
  background-image: radial-gradient(#9ca3af 1.5px, transparent 1.5px);
  background-size: 24px 24px;
}

/* Colored dots */
.bg-dots-color {
  background-color: #f0fdf4;
  background-image: radial-gradient(#86efac 1px, transparent 1px);
  background-size: 16px 16px;
}`,
    htmlPreview: `<div class="bg-dots" style="text-align:center;padding:28px 20px;border-radius:12px"><strong>Dot Pattern</strong><br><span style="color:#6b7280;font-size:14px">Clean radial-gradient grid</span></div>`,
    tags: ["pattern", "dots", "grid", "background"],
  },
  {
    id: "bg-checkerboard",
    name: "Checkerboard",
    category: "background",
    description: "A classic checkerboard pattern using linear-gradient, useful for image placeholders and design previews.",
    cssCode: `.bg-checkerboard {
  background-color: #f3f4f6;
  background-image:
    linear-gradient(45deg, #e5e7eb 25%, transparent 25%),
    linear-gradient(-45deg, #e5e7eb 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #e5e7eb 75%),
    linear-gradient(-45deg, transparent 75%, #e5e7eb 75%);
  background-size: 20px 20px;
  background-position:
    0 0, 0 10px, 10px -10px, -10px 0px;
  padding: 24px;
  border-radius: 12px;
}`,
    htmlPreview: `<div class="bg-checkerboard" style="text-align:center;padding:28px 20px;border-radius:12px"><strong>Checkerboard</strong><br><span style="color:#6b7280;font-size:14px">Classic alternating squares</span></div>`,
    tags: ["checkerboard", "pattern", "grid", "background"],
  },
  {
    id: "bg-stripes",
    name: "Diagonal Stripes",
    category: "background",
    description: "A repeating diagonal stripe pattern using linear-gradient, great for decorative backgrounds and visual separation.",
    cssCode: `.bg-stripes {
  background: repeating-linear-gradient(
    45deg,
    #f3f4f6,
    #f3f4f6 10px,
    #e5e7eb 10px,
    #e5e7eb 20px
  );
  padding: 24px;
  border-radius: 12px;
}

/* Colored stripes */
.bg-stripes-color {
  background: repeating-linear-gradient(
    -45deg,
    transparent,
    transparent 10px,
    rgba(16, 185, 129, 0.1) 10px,
    rgba(16, 185, 129, 0.1) 20px
  );
  background-color: #f0fdf4;
}`,
    htmlPreview: `<div class="bg-stripes" style="text-align:center;padding:28px 20px;border-radius:12px"><strong>Diagonal Stripes</strong><br><span style="color:#6b7280;font-size:14px">Repeating linear gradient</span></div>`,
    tags: ["stripes", "diagonal", "pattern", "background"],
  },
  {
    id: "bg-noise",
    name: "Noise Texture",
    category: "background",
    description: "A subtle noise texture overlay using SVG filters for a grainy, organic background feel commonly seen in modern web design.",
    cssCode: `.bg-noise {
  position: relative;
  background-color: #f9fafb;
  padding: 24px;
  border-radius: 12px;
  overflow: hidden;
}

.bg-noise::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0.4;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E");
  background-repeat: repeat;
  pointer-events: none;
  border-radius: inherit;
}`,
    htmlPreview: `<div class="bg-noise" style="text-align:center;padding:28px 20px;border-radius:12px"><strong style="position:relative">Noise Texture</strong><br><span style="color:#6b7280;font-size:14px;position:relative">SVG filter grain overlay</span></div>`,
    tags: ["noise", "grain", "texture", "organic"],
  },

  // ========== LOADING ==========
  {
    id: "load-spinner",
    name: "Spinner",
    category: "loading",
    description: "A smooth rotating spinner using border tricks and CSS animation, the most universal loading indicator pattern.",
    cssCode: `.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e5e7eb;
  border-top-color: #10b981;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Double ring variant */
.spinner-double {
  width: 40px;
  height: 40px;
  border: 4px solid transparent;
  border-top-color: #10b981;
  border-bottom-color: #10b981;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

/* Dotted spinner */
.spinner-dots {
  display: flex;
  gap: 6px;
}

.spinner-dots span {
  width: 10px;
  height: 10px;
  background: #10b981;
  border-radius: 50%;
  animation: dotBounce 1.4s ease-in-out infinite;
}

.spinner-dots span:nth-child(2) { animation-delay: 0.16s; }
.spinner-dots span:nth-child(3) { animation-delay: 0.32s; }

@keyframes dotBounce {
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
  40% { transform: scale(1); opacity: 1; }
}`,
    htmlPreview: `<div style="display:flex;gap:32px;align-items:center;justify-content:center;padding:24px"><div class="spinner"></div><div class="spinner-double"></div><div class="spinner-dots"><span></span><span></span><span></span></div></div>`,
    tags: ["spinner", "loading", "rotate", "indicator"],
  },
  {
    id: "load-skeleton",
    name: "Skeleton Loader",
    category: "loading",
    description: "A content placeholder that mimics the shape of actual content with a shimmer animation, reducing perceived load time.",
    cssCode: `.skeleton {
  background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
  border-radius: 8px;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Usage examples */
.skeleton-text { height: 14px; margin-bottom: 10px; }
.skeleton-text:last-child { width: 60%; }
.skeleton-title { height: 22px; width: 70%; margin-bottom: 16px; }
.skeleton-avatar { width: 48px; height: 48px; border-radius: 50%; }
.skeleton-image { height: 140px; margin-bottom: 12px; }`,
    htmlPreview: `<div style="padding:20px;max-width:280px"><div class="skeleton skeleton-image" style="height:100px;margin-bottom:12px"></div><div class="skeleton skeleton-title" style="height:18px;width:65%;margin-bottom:10px"></div><div class="skeleton skeleton-text"></div><div class="skeleton skeleton-text"></div><div class="skeleton skeleton-text" style="width:50%"></div></div>`,
    tags: ["skeleton", "shimmer", "placeholder", "loading"],
  },
  {
    id: "load-progress",
    name: "Progress Bar",
    category: "loading",
    description: "An animated progress bar with a gradient fill and subtle glow, useful for file uploads, step completion, and loading states.",
    cssCode: `.progress-bar {
  width: 100%;
  height: 8px;
  background: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  width: 65%;
  background: linear-gradient(90deg, #10b981, #34d399);
  border-radius: 4px;
  animation: progressGlow 2s ease-in-out infinite alternate;
}

@keyframes progressGlow {
  from { box-shadow: 0 0 4px rgba(16, 185, 129, 0.3); }
  to { box-shadow: 0 0 12px rgba(16, 185, 129, 0.6); }
}

/* Indeterminate variant */
.progress-indeterminate .progress-bar-fill {
  width: 30%;
  animation: indeterminate 1.5s ease-in-out infinite;
}

@keyframes indeterminate {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(400%); }
}`,
    htmlPreview: `<div style="padding:24px"><div class="progress-bar"><div class="progress-bar-fill"></div></div><p style="margin:8px 0 0;font-size:14px;color:#6b7280">65% Complete</p></div>`,
    tags: ["progress", "bar", "loading", "indeterminate"],
  },

  // ========== TRANSFORMS ==========
  {
    id: "transform-flip",
    name: "Card Flip",
    category: "transform",
    description: "A 3D card flip effect that reveals content on the back side when hovered, perfect for product cards and feature showcases.",
    cssCode: `.flip-container {
  perspective: 1000px;
  width: 200px;
  height: 140px;
}

.flip-card {
  width: 100%;
  height: 100%;
  position: relative;
  transition: transform 0.6s ease;
  transform-style: preserve-3d;
}

.flip-container:hover .flip-card {
  transform: rotateY(180deg);
}

.flip-front, .flip-back {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.flip-front { background: linear-gradient(135deg, #667eea, #764ba2); color: white; }
.flip-back { background: #1f2937; color: white; transform: rotateY(180deg); }`,
    htmlPreview: `<div class="flip-container"><div class="flip-card"><div class="flip-front"><strong>Front</strong><span style="font-size:13px;opacity:0.8">Hover to flip</span></div><div class="flip-back"><strong>Back</strong><span style="font-size:13px;opacity:0.8">Hidden content</span></div></div></div>`,
    tags: ["flip", "3d", "card", "perspective"],
  },
  {
    id: "transform-rotate-icon",
    name: "Icon Rotate",
    category: "transform",
    description: "A smooth 360-degree rotation on hover for icons and decorative elements, adding a subtle interactive detail.",
    cssCode: `.icon-rotate {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #f0fdf4;
  color: #10b981;
  font-size: 24px;
  transition: transform 0.5s ease, background-color 0.3s ease;
}

.icon-rotate:hover {
  transform: rotate(360deg);
  background: #10b981;
  color: white;
}`,
    htmlPreview: `<div style="display:flex;gap:16px;padding:24px;justify-content:center"><div class="icon-rotate">⟳</div><div class="icon-rotate">✦</div><div class="icon-rotate">◈</div></div>`,
    tags: ["rotate", "icon", "hover", "interactive"],
  },
  {
    id: "transform-tilt",
    name: "Tilt Effect",
    category: "transform",
    description: "A CSS-only tilt effect using pseudo-elements and gradients to simulate 3D perspective shifts on hover.",
    cssCode: `.tilt-card {
  position: relative;
  padding: 24px;
  border-radius: 12px;
  background: #ffffff;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  transform-style: preserve-3d;
}

.tilt-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(255,255,255,0.4), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.tilt-card:hover {
  transform: perspective(800px) rotateX(3deg) rotateY(-3deg) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.tilt-card:hover::before {
  opacity: 1;
}`,
    htmlPreview: `<div class="tilt-card" style="text-align:center"><strong>Tilt on Hover</strong><br><span style="color:#6b7280;font-size:14px">CSS-only 3D perspective shift</span></div>`,
    tags: ["tilt", "3d", "perspective", "hover"],
  },,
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

];