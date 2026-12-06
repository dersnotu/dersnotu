export interface LiquidGlassDesignSpec {
  id: number; // 1..20
  defaultColor: string;
  dark: boolean;
}

function hexToRgbNorm(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [0.06, 0.58, 0.48];
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

const VERT_SRC = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;

uniform vec2 u_res;
uniform vec3 u_color;
uniform float u_dark;
uniform int u_design;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float causticNet(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float minD = 1.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 n = vec2(float(x), float(y));
      float h = hash21(i + n);
      vec2 pt = n + 0.5 + 0.38 * vec2(sin(h * 6.2831), cos(h * 6.2831)) - f;
      minD = min(minD, dot(pt, pt));
    }
  }
  float edge = sqrt(minD);
  return pow(clamp(edge * 1.15, 0.0, 1.0), 4.2);
}

float designField(vec2 p, int d) {
  // Returns primary heightfield for refractive 3D glass ridges & folds
  if (d == 1) {
    // 1. Zümrüt Kıvrım (sweeping layered glass ribbons + caustic pool)
    float w1 = sin(p.x * 2.1 - p.y * 1.4 + 0.5 * sin(p.x * 1.3)) * 0.42;
    float w2 = sin(p.x * 3.4 - p.y * 2.3 + 1.2) * 0.24;
    float w3 = cos(p.x * 1.1 + p.y * 1.8) * 0.28;
    return w1 + w2 + w3;
  } else if (d == 2) {
    // 2. Kristal Şerit
    return sin(p.x * 2.8 + p.y * 2.2) * 0.38 + sin(p.x * 5.2 - p.y * 1.6) * 0.16;
  } else if (d == 3) {
    // 3. Buzul Lens Küreleri
    float c1 = exp(-dot(p - vec2(-0.45, 0.15), p - vec2(-0.45, 0.15)) * 2.8);
    float c2 = exp(-dot(p - vec2(0.42, -0.12), p - vec2(0.42, -0.12)) * 2.2);
    float c3 = exp(-dot(p - vec2(0.05, 0.45), p - vec2(0.05, 0.45)) * 3.6);
    return (c1 + c2 * 0.9 - c3 * 0.6) * 0.85;
  } else if (d == 4) {
    // 4. Oluklu Cam (Fluted glass reeds)
    float flute = sin((p.x * 1.1 + p.y * 0.28) * 26.0) * 0.14;
    float swell = sin(p.x * 1.7 + p.y * 1.2) * 0.36;
    return flute + swell;
  } else if (d == 5) {
    // 5. Prizma Katmanı (stepped crystal slabs)
    float s = p.x * 1.6 - p.y * 1.3;
    return floor(s * 2.5) * 0.16 + fract(s * 2.5) * 0.12 + sin(p.y * 2.1) * 0.22;
  } else if (d == 6) {
    // 6. Sıvı İpek (S-curve satin folds)
    return sin(p.y * 3.2 + sin(p.x * 2.4) * 1.4) * 0.45 + cos(p.x * 1.8) * 0.18;
  } else if (d == 7) {
    // 7. Su Halkaları (Concentric caustic ripples)
    float r1 = length(p - vec2(-0.35, -0.25));
    float r2 = length(p - vec2(0.45, 0.30));
    return sin(r1 * 11.0) * exp(-r1 * 1.5) * 0.42 + sin(r2 * 9.0) * exp(-r2 * 1.4) * 0.38;
  } else if (d == 8) {
    // 8. Kavisli Kalkan (Wide sweeping arc)
    float arc = length(p - vec2(0.65, -0.75));
    return sin(arc * 5.4) * 0.35 + smoothstep(1.3, 0.3, arc) * 0.45;
  } else if (d == 9) {
    // 9. Elmas Faset
    float a = abs(p.x * 1.5 + p.y * 1.1);
    float b = abs(p.x * 1.1 - p.y * 1.6);
    return sin(a * 3.5) * 0.28 + cos(b * 3.5) * 0.28;
  } else if (d == 10) {
    // 10. Tül Perde Cam
    return sin(p.x * 2.6 + cos(p.y * 3.1) * 1.1) * 0.32 + sin(p.y * 4.2 - p.x * 1.5) * 0.18;
  } else if (d == 11) {
    // 11. Optik Mercek Halka (Torus)
    float ring = abs(length(p * vec2(0.85, 1.05)) - 0.52);
    return exp(-ring * 5.2) * 0.72 + sin(p.x * 1.8 + p.y * 1.4) * 0.14;
  } else if (d == 12) {
    // 12. Okyanus Kabarması
    return sin(p.y * 2.8 + p.x * 1.1) * 0.36 + cos(p.x * 3.4 - p.y * 1.8) * 0.22;
  } else if (d == 13) {
    // 13. Fırçalanmış Prizma
    float micro = sin((p.x - p.y * 0.7) * 34.0) * 0.09;
    return micro + cos(p.x * 1.5 + p.y * 1.9) * 0.38;
  } else if (d == 14) {
    // 14. Buzul Kemer
    float arch1 = exp(-pow(p.y - 0.35 * (1.0 - p.x * p.x), 2.0) * 7.5);
    float arch2 = exp(-pow(p.y + 0.25 - 0.3 * sin(p.x * 2.2), 2.0) * 8.0);
    return arch1 * 0.65 - arch2 * 0.45;
  } else if (d == 15) {
    // 15. Sarmal Tünel
    float ang = atan(p.y, p.x);
    float rad = length(p);
    return sin(ang * 3.0 + rad * 5.5) * 0.34 + exp(-rad * 1.4) * 0.32;
  } else if (d == 16) {
    // 16. Sıvı Ayna
    return sin(p.x * 2.2 + sin(p.y * 2.7)) * 0.30 + cos(p.y * 3.6 - cos(p.x * 2.1)) * 0.26;
  } else if (d == 17) {
    // 17. Katlı Yelpaze
    float ang = atan(p.y + 0.65, p.x + 0.35);
    return sin(ang * 14.0) * 0.24 + sin(length(p) * 3.0) * 0.22;
  } else if (d == 18) {
    // 18. Kanyon Işığı
    float k = p.y + 0.35 * sin(p.x * 2.0);
    return sin(k * 5.8) * 0.36 + cos(p.x * 1.4) * 0.22;
  } else if (d == 19) {
    // 19. Yüzen Kavis
    float d1 = exp(-dot(p - vec2(-0.25, 0.22), p - vec2(-0.25, 0.22)) * 1.9);
    float d2 = exp(-dot(p - vec2(0.32, -0.26), p - vec2(0.32, -0.26)) * 2.4);
    return d1 * 0.68 + d2 * 0.54;
  } else {
    // 20. Kristal Ufuk
    float h = exp(-pow(p.y - 0.14 * sin(p.x * 2.5), 2.0) * 6.0);
    return h * 0.62 + sin(p.x * 3.1 + p.y * 1.7) * 0.22;
  }
}

void main() {
  vec2 aspect = vec2(u_res.x / max(1.0, u_res.y), 1.0);
  vec2 p = (v_uv - 0.5) * aspect * 1.75;

  float eps = 0.004;
  float h0 = designField(p, u_design);
  float hx = designField(p + vec2(eps, 0.0), u_design);
  float hy = designField(p + vec2(0.0, eps), u_design);

  vec3 N = normalize(vec3((h0 - hx) / eps * 0.38, (h0 - hy) / eps * 0.38, 1.0));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 L1 = normalize(vec3(-0.6, 0.72, 0.85));
  vec3 L2 = normalize(vec3(0.7, -0.45, 0.65));

  float fresnel = pow(max(1.0 - clamp(dot(N, V), 0.0, 1.0), 0.0001), 2.6);
  float diff = max(dot(N, L1), 0.0) * 0.65 + max(dot(N, L2), 0.0) * 0.35;
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  float spec1 = pow(max(dot(N, H1), 0.0001), 42.0);
  float spec2 = pow(max(dot(N, H2), 0.0001), 24.0);

  // Subtle contour ribbon edge highlight (reproduces crisp bright liquid glass edge lines)
  float contourA = smoothstep(0.055, 0.0, abs(fract(h0 * 2.2) - 0.5));
  float contourB = smoothstep(0.04, 0.0, abs(fract(h0 * 4.1 + 0.25) - 0.5));
  float rimGlow = clamp(fresnel * 1.25 + contourA * 0.55 + contourB * 0.28, 0.0, 1.3);

  // Caustic underwater light pattern on shadowed areas
  float caust = causticNet(p * 3.6 + N.xy * 1.6);

  vec3 base = u_color;
  vec3 deepTint = mix(base * 0.14, vec3(0.015, 0.03, 0.045), 0.55);
  vec3 brightTint = mix(base, vec3(1.0), 0.72);
  vec3 airyTint = mix(base, vec3(0.95, 0.98, 1.0), 0.86);

  vec3 col;
  if (u_dark > 0.5) {
    // Rich deep refractive studio glass
    col = mix(deepTint, base * 0.92, clamp(0.28 + diff * 0.62 + h0 * 0.24, 0.0, 1.0));
    col += base * caust * 0.38;
    col += brightTint * rimGlow * 0.48;
    col += vec3(1.0) * (spec1 * 0.85 + spec2 * 0.32);
    // Top-left studio haze glow like curved glass photograph
    float topHaze = smoothstep(0.95, -0.55, p.y - p.x * 0.45);
    col = mix(col, mix(base, vec3(0.86, 0.94, 0.96), 0.42), topHaze * 0.24);
  } else {
    // Luminous frosted daylight studio glass
    col = mix(airyTint, mix(base, vec3(1.0), 0.36), clamp(0.24 + diff * 0.55 + h0 * 0.22, 0.0, 1.0));
    col -= base * (1.0 - diff) * 0.10;
    col += mix(base, vec3(1.0), 0.55) * caust * 0.26;
    col += vec3(1.0) * (rimGlow * 0.46 + spec1 * 0.78 + spec2 * 0.25);
  }

  // Soft vignette for reading clarity
  float vig = smoothstep(1.55, 0.35, length(v_uv - 0.5));
  col *= mix(0.88, 1.04, vig);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

function drawCanvas2dFallback(
  canvas: HTMLCanvasElement,
  designId: number,
  colorHex: string,
  isDark: boolean
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const [r, g, b] = hexToRgbNorm(colorHex).map((v) => Math.round(v * 255));

  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  if (isDark) {
    bgGrad.addColorStop(0, `rgb(${Math.round(r * 0.24)}, ${Math.round(g * 0.24)}, ${Math.round(b * 0.24)})`);
    bgGrad.addColorStop(0.55, `rgb(${Math.round(r * 0.45)}, ${Math.round(g * 0.45)}, ${Math.round(b * 0.45)})`);
    bgGrad.addColorStop(1, `rgb(${Math.round(r * 0.12)}, ${Math.round(g * 0.12)}, ${Math.round(b * 0.12)})`);
  } else {
    bgGrad.addColorStop(0, `rgb(${Math.round(r * 0.3 + 178)}, ${Math.round(g * 0.3 + 178)}, ${Math.round(b * 0.3 + 178)})`);
    bgGrad.addColorStop(1, `rgb(${Math.round(r * 0.4 + 145)}, ${Math.round(g * 0.4 + 145)}, ${Math.round(b * 0.4 + 145)})`);
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Draw layered translucent curved glass waves with specular rim lines
  const waves = 4 + (designId % 3);
  for (let i = 0; i < waves; i++) {
    const phase = designId * 0.7 + i * 1.1;
    const baseY = h * (0.22 + i * (0.68 / waves));
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, baseY);
    ctx.bezierCurveTo(
      w * 0.3,
      baseY - h * 0.22 * Math.sin(phase),
      w * 0.7,
      baseY + h * 0.22 * Math.cos(phase),
      w,
      baseY - h * 0.08 * Math.sin(phase + 1)
    );
    ctx.lineTo(w, h);
    ctx.closePath();

    const waveGrad = ctx.createLinearGradient(0, baseY - 120, w, baseY + 140);
    waveGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${isDark ? 0.34 : 0.22})`);
    waveGrad.addColorStop(1, `rgba(255, 255, 255, ${isDark ? 0.08 : 0.32})`);
    ctx.fillStyle = waveGrad;
    ctx.fill();

    // Crisp rim highlight
    ctx.beginPath();
    ctx.moveTo(0, baseY);
    ctx.bezierCurveTo(
      w * 0.3,
      baseY - h * 0.22 * Math.sin(phase),
      w * 0.7,
      baseY + h * 0.22 * Math.cos(phase),
      w,
      baseY - h * 0.08 * Math.sin(phase + 1)
    );
    ctx.strokeStyle = `rgba(255, 255, 255, ${isDark ? 0.42 : 0.72})`;
    ctx.lineWidth = Math.max(1.2, h * 0.003);
    ctx.stroke();
  }
}

interface GlState {
  gl: WebGL2RenderingContext;
  program: WebGLProgram;
  uRes: WebGLUniformLocation | null;
  uColor: WebGLUniformLocation | null;
  uDark: WebGLUniformLocation | null;
  uDesign: WebGLUniformLocation | null;
  vao: WebGLVertexArrayObject | null;
}

const glCache = new WeakMap<HTMLCanvasElement, GlState>();

function initWebGl(canvas: HTMLCanvasElement): GlState | null {
  const existing = glCache.get(canvas);
  if (existing) return existing;

  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: true,
    preserveDrawingBuffer: true,
    powerPreference: 'default',
  });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  };

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );
  const loc = gl.getAttribLocation(program, 'a_pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const state: GlState = {
    gl,
    program,
    uRes: gl.getUniformLocation(program, 'u_res'),
    uColor: gl.getUniformLocation(program, 'u_color'),
    uDark: gl.getUniformLocation(program, 'u_dark'),
    uDesign: gl.getUniformLocation(program, 'u_design'),
    vao,
  };
  glCache.set(canvas, state);
  return state;
}

export function renderLiquidGlassToCanvas(
  canvas: HTMLCanvasElement,
  designId: number,
  colorHex: string,
  isDark: boolean
) {
  const [r, g, b] = hexToRgbNorm(colorHex);
  const glState = initWebGl(canvas);
  if (glState && !glState.gl.isContextLost()) {
    const { gl, program, uRes, uColor, uDark, uDesign, vao } = glState;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(program);
    gl.bindVertexArray(vao);
    if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
    if (uColor) gl.uniform3f(uColor, r, g, b);
    if (uDark) gl.uniform1f(uDark, isDark ? 1.0 : 0.0);
    if (uDesign) gl.uniform1i(uDesign, Math.max(1, Math.min(20, Math.round(designId))));
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    return;
  }

  if (glState && glState.gl.isContextLost()) {
    glCache.delete(canvas);
  }
  drawCanvas2dFallback(canvas, designId, colorHex, isDark);
}

let sharedThumbCanvas: HTMLCanvasElement | null = null;
const thumbUrlCache = new Map<string, string>();

export function getLiquidGlassThumbnailDataUrl(
  designId: number,
  colorHex: string,
  isDark: boolean
): string {
  if (typeof document === 'undefined') return '';
  const key = `${designId}:${colorHex.toLowerCase()}:${isDark ? 1 : 0}`;
  const cached = thumbUrlCache.get(key);
  if (cached) return cached;

  if (!sharedThumbCanvas) {
    sharedThumbCanvas = document.createElement('canvas');
    sharedThumbCanvas.width = 240;
    sharedThumbCanvas.height = 128;
  }

  renderLiquidGlassToCanvas(sharedThumbCanvas, designId, colorHex, isDark);
  const url = sharedThumbCanvas.toDataURL('image/jpeg', 0.85);
  if (thumbUrlCache.size > 120) {
    thumbUrlCache.clear();
  }
  thumbUrlCache.set(key, url);
  return url;
}
