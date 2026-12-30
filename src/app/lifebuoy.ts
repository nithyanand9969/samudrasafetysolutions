import {
  AmbientLight, CatmullRomCurve3, DirectionalLight, Group, Mesh, MeshStandardMaterial,
  PerspectiveCamera, Scene, TorusGeometry, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';

export function createScene(canvas: HTMLCanvasElement, initiallyPaused: boolean) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, .1, 20);
  camera.position.z = 6.1;
  const buoy = new Group();
  scene.add(buoy, new AmbientLight(0xeaf7ff, 1.05));
  const light = (color: number, power: number, x: number, y: number, z: number) => {
    const lamp = new DirectionalLight(color, power);
    lamp.position.set(x, y, z);
    scene.add(lamp);
  };
  light(0xfff4df, 2.6, -3, 5, 4);
  light(0x68dfff, 3.6, 3, 2, -3);
  light(0xffb776, .65, 3, -4, 1);

  const material = (color: number, roughness: number) => new MeshStandardMaterial({color, roughness});
  const orange = material(0xff5905, .33);
  const white = material(0xf3f6ef, .24);
  const piping = material(0xb83304, .48);
  const cord = material(0xffedcc, .79);
  const radius = 1.06, thickness = .352, quarter = Math.PI / 2;
  const ring = new Mesh(new TorusGeometry(radius, thickness, 56, 180), orange);
  buoy.add(ring);

  // Reflective tape and raised seams wrap around the foam core.
  for (let i = 0; i < 4; i++) {
    const angle = (i + .5) * quarter;
    const band = new Mesh(new TorusGeometry(radius, thickness + .012, 56, 36, .46), white);
    band.rotation.z = angle - .23;
    buoy.add(band);
    for (const side of [-1, 1]) {
      const edge = angle + side * .239;
      const seam = new Mesh(new TorusGeometry(thickness, .009, 8, 64), piping);
      seam.rotation.order = 'ZXY';
      seam.rotation.set(quarter, 0, edge);
      seam.position.set(radius * Math.cos(edge), radius * Math.sin(edge), 0);
      buoy.add(seam);
    }
  }

  // Three helical strands follow a closed grab line, held at the tape centres.
  for (let strand = 0; strand < 3; strand++) {
    const points: Vector3[] = [];
    for (let i = 0; i < 960; i++) {
      const a = i * Math.PI * 2 / 960;
      const twist = 60 * a + strand * Math.PI * 2 / 3;
      const slack = Math.cos(2 * a) ** 2;
      const r = 1.392 + .215 * slack + .017 * Math.cos(twist);
      points.push(new Vector3(r * Math.cos(a), r * Math.sin(a), .018 * Math.sin(twist) + .045 * slack));
    }
    buoy.add(new Mesh(new TubeGeometry(new CatmullRomCurve3(points, true), 960, .019, 6, true), cord));
  }

  let frame = 0, last = 0, time = 0, x = 0, y = 0, targetX = 0, targetY = 0;
  let paused = initiallyPaused, visible = false;
  function draw() {
    buoy.position.y = .062 * Math.sin(time * 1.25);
    buoy.rotation.set(.22 + .105 * Math.cos(time * .86) + y, -.37 + .16 * Math.sin(time * .74) + x,
      -.16 + .12 * Math.sin(time * .67));
    renderer.render(scene, camera);
  }
  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, .06);
    if (dt >= 1 / 45) {
      last = now;
      time += dt;
      const blend = 1 - Math.exp(-6 * dt);
      x += (targetX - x) * blend;
      y += (targetY - y) * blend;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (!paused && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function resize() {
    const size = Math.max(1, canvas.clientWidth);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(size, size, false);
    draw();
  }
  const hero = canvas.closest('section')!;
  function move(event: PointerEvent) {
    if (paused || event.pointerType === 'touch') return;
    const bounds = hero.getBoundingClientRect();
    targetX = ((event.clientX - bounds.left) / bounds.width - .5) * .66;
    targetY = ((event.clientY - bounds.top) / bounds.height - .5) * .54;
  }
  function reset() { targetX = targetY = 0; }
  const viewport = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  const sizes = new ResizeObserver(resize);
  resize();
  sizes.observe(canvas);
  viewport.observe(canvas);
  hero.addEventListener('pointermove', move);
  hero.addEventListener('pointerleave', reset);
  document.addEventListener('visibilitychange', sync);
  return {
    pause(value: boolean) { paused = value; sync(); },
    dispose() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      viewport.disconnect();
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      document.removeEventListener('visibilitychange', sync);
      buoy.children.forEach(mesh => { if (mesh instanceof Mesh) mesh.geometry.dispose(); });
      [orange, white, piping, cord].forEach(m => m.dispose());
      renderer.dispose();
    },
  };
}
