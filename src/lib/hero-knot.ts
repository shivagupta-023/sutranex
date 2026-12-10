import {
  Group, Mesh, PerspectiveCamera, Scene, ShaderMaterial, TorusKnotGeometry, WebGLRenderer,
} from "three";

const vertexShader = `
  uniform float elapsed;
  varying vec3 surfaceNormal;
  varying vec3 surfacePosition;
  varying vec2 knotUv;

  void main() {
    const float turn = 6.28318530718;
    float u = uv.x * turn + 0.523599;
    float v = uv.y * turn;
    float width = 1.16 + 0.55 * cos(3.0 * u);
    float widthSlope = -1.65 * sin(3.0 * u);
    vec3 radial = vec3(cos(2.0 * u), sin(2.0 * u), 0.0);
    vec3 azimuth = vec3(-radial.y, radial.x, 0.0);
    vec3 center = width * radial + vec3(0.0, 0.0, 0.55 * sin(3.0 * u));
    vec3 tangent = normalize(widthSlope * radial + 2.0 * width * azimuth + vec3(0.0, 0.0, 1.65 * cos(3.0 * u)));
    vec3 side = normalize(radial - dot(radial, tangent) * tangent);
    vec3 binormal = cross(side, tangent);
    vec3 profile = side * cos(v) + binormal * sin(v);
    vec3 profileTangent = -side * sin(v) + binormal * cos(v);

    // Integer windings join exactly across both UV seams.
    float phase = 24.0 * v + 6.0 * u - 4.2 * elapsed;
    float radius = 0.425 + 0.013 * cos(phase);
    float slope = -0.312 * sin(phase);
    vec3 normal = normalize(radius * profile - slope * profileTangent);
    vec4 viewPosition = modelViewMatrix * vec4(center + radius * profile, 1.0);
    surfaceNormal = normalMatrix * normal;
    surfacePosition = viewPosition.xyz;
    knotUv = uv;
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const fragmentShader = `
  uniform float elapsed;
  varying vec3 surfaceNormal;
  varying vec3 surfacePosition;
  varying vec2 knotUv;

  void main() {
    vec3 n = normalize(surfaceNormal);
    vec3 view = normalize(-surfacePosition);
    if (dot(n, view) < 0.0) n = -n;
    vec3 reflected = reflect(-view, n);
    vec3 key = normalize(vec3(-0.48, 0.74, 0.66));
    vec3 fill = normalize(vec3(0.74, -0.40, 0.59));
    vec3 rim = normalize(vec3(-0.81, -0.30, -0.20));
    float keyLight = max(dot(n, key), 0.0);
    float fillLight = max(dot(n, fill), 0.0);
    float broad = pow(max(dot(reflected, key), 0.0), 7.0);
    float strip = pow(max(dot(reflected, key), 0.0), 62.0);
    float blueStrip = pow(max(dot(reflected, fill), 0.0), 26.0);
    float edge = pow(1.0 - clamp(dot(n, view), 0.0, 1.0), 3.0);
    float colorMix = smoothstep(-1.6, 1.5, surfacePosition.x - 0.45 * surfacePosition.y + 0.6 * sin(knotUv.x * 6.28318530718));
    vec3 violet = vec3(0.41, 0.18, 0.86);
    vec3 cobalt = vec3(0.065, 0.19, 0.95);
    vec3 tint = mix(violet, cobalt, colorMix);
    float current = 0.5 + 0.5 * cos(knotUv.x * 18.8495559 - elapsed * 1.2);
    vec3 color = tint * (0.10 + 0.28 * keyLight + 0.22 * fillLight + 0.08 * current);
    color += broad * mix(vec3(0.38, 0.24, 0.70), vec3(0.13, 0.22, 0.72), colorMix);
    color += strip * vec3(0.96, 0.82, 1.0);
    color += blueStrip * vec3(0.10, 0.35, 0.88);
    color += edge * max(dot(n, rim), 0.0) * vec3(0.21, 0.10, 0.42);
    color += edge * 0.35 * vec3(0.33, 0.22, 0.95);
    float depthShade = smoothstep(-11.0, -7.4, surfacePosition.z);
    color *= mix(0.55, 1.08, depthShade);
    gl_FragColor = vec4(color, 1.0);
  }
`;

export function mountHeroKnot(canvas: HTMLCanvasElement, motion: MediaQueryList) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 40);
  camera.position.z = 9.2;

  // The knot geometry supplies the indexed UV grid. The vertex shader shapes its surface.
  const compact = window.matchMedia("(max-width: 767px) and (pointer: coarse)").matches;
  const geometry = new TorusKnotGeometry(1, 0.3, compact ? 180 : 280, compact ? 96 : 144);
  const elapsed = { value: 0 };
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms: { elapsed } });
  const knot = new Mesh(geometry, material);
  knot.frustumCulled = false;
  const stage = new Group();
  stage.add(knot);
  scene.add(stage);

  // Pointer tilt (desktop only) eased toward its target every frame.
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  function onPointer(event: PointerEvent) {
    pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
  }

  let visible = true;
  let available = true;
  let frame = 0;
  let previous: number | undefined;

  function draw() {
    const t = elapsed.value;
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    // Full turn around the vertical axis so the knot reads as a real object, with a gentle tumble.
    stage.rotation.set(
      0.42 + 0.16 * Math.sin(t * 0.31) + pointer.y * 0.35,
      t * 0.32 + pointer.x * 0.55,
      0.08 * Math.sin(t * 0.23),
    );
    knot.rotation.z = -Math.PI / 6 - t * 0.18;
    stage.position.y = 0.08 * Math.sin(t * 0.7);
    renderer.render(scene, camera);
  }

  function tick(now: number) {
    // Keep the same phase across visibility changes and limit catch-up after a long frame.
    if (previous !== undefined) elapsed.value += Math.min((now - previous) / 1000, 0.05);
    previous = now;
    draw();
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    previous = undefined;
    if (available && visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(tick);
  }

  function resize() {
    if (!available) return;
    const { clientWidth, clientHeight } = canvas;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.5 : 1.75));
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / Math.max(clientHeight, 1);
    camera.updateProjectionMatrix();
    draw();
  }

  function loseContext(event: Event) {
    event.preventDefault();
    available = false;
    delete canvas.dataset.ready;
    sync();
  }

  function restoreContext() {
    available = true;
    resize();
    canvas.dataset.ready = "true";
    sync();
  }

  const size = new ResizeObserver(resize);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });

  resize();
  canvas.dataset.ready = "true";
  size.observe(canvas);
  intersection.observe(canvas);
  canvas.addEventListener("webglcontextlost", loseContext);
  canvas.addEventListener("webglcontextrestored", restoreContext);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });
  sync();

  return () => {
    cancelAnimationFrame(frame);
    size.disconnect();
    intersection.disconnect();
    canvas.removeEventListener("webglcontextlost", loseContext);
    canvas.removeEventListener("webglcontextrestored", restoreContext);
    document.removeEventListener("visibilitychange", sync);
    motion.removeEventListener("change", sync);
    window.removeEventListener("pointermove", onPointer);
    delete canvas.dataset.ready;
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
