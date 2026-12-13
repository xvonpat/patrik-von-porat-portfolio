import * as THREE from 'three';
import { addDust } from './studio';

const exhibits = {
  'the-unfinished': () => import('./marble'),
  'the-butcher': () => import('./butcher'),
  'obsidian-monolith': () => import('./monolith'),
};

export function mountExhibit(container, settings, { onReady, onError, coarsePointer }) {
  const slot = container.closest('main')?.querySelector('[data-sculpture-slot]');
  if (!slot) throw new Error('Missing sculpture frame');
  const controller = new AbortController();
  const { signal } = controller;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  const canvas = renderer.domElement;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1.22, 1.22, 1.22, -1.22, 0.1, 15);
  camera.position.z = 5;
  const uniforms = {
    time: { value: 0 },
    pointer: { value: new THREE.Vector2() },
    pulse: { value: 0 },
    density: { value: 1 },
  };
  const target = new THREE.Vector2();
  let inView = false,
    mounted = false,
    frame = 0,
    last = 0,
    sinceTap = Infinity;
  let compact = false,
    down = null;
  let update;
  const resize = new ResizeObserver(layout);
  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  });

  function dispose() {
    if (signal.aborted) return;
    controller.abort();
    cancelAnimationFrame(frame);
    resize.disconnect();
    visibility.disconnect();
    const resources = new Set();
    scene.traverse((object) => {
      const { geometry, material } = object;
      if (object.isInstancedMesh) resources.add(object);
      if (geometry) resources.add(geometry);
      if (material) {
        resources.add(material);
        for (const { value } of Object.values(material.uniforms || {})) {
          if (value?.isTexture) resources.add(value);
        }
      }
    });
    resources.forEach((resource) => resource.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  }
  function fail(error) {
    if (signal.aborted) return;
    dispose();
    onError(error);
  }
  function draw() {
    if (!mounted || signal.aborted) return;
    try {
      update(uniforms.time.value, uniforms.pointer.value, uniforms.pulse.value);
      renderer.render(scene, camera);
    } catch (error) {
      fail(error);
    }
  }
  function layout() {
    const { left, width, height } = slot.getBoundingClientRect();
    compact = coarsePointer || window.innerWidth < 1024;
    const available = 2 * (document.documentElement.clientWidth - left) - width;
    const size = Math.floor(Math.min(width * 1.21, height * 1.18, available, 760));
    if (size <= 0) return;
    const ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2, 1120 / size);
    if (canvas.style.width === `${size}px` && renderer.getPixelRatio() === ratio) return;
    uniforms.density.value = (ratio * size) / 540;
    renderer.setPixelRatio(ratio);
    renderer.setSize(size, size);
    draw();
  }
  function tick(now) {
    frame = 0;
    if (!inView || document.hidden || signal.aborted || motion.matches) return;
    if (!last || now - last >= 1000 / (compact ? 24 : 45) - 1) {
      const dt = last ? Math.min(0.075, (now - last) / 1000) : 0;
      last = now;
      uniforms.time.value += dt;
      uniforms.pointer.value.lerp(target, 1 - Math.exp(-5 * dt));
      sinceTap += dt;
      uniforms.pulse.value =
        sinceTap < 3.2 ? (1 - Math.exp(-10 * sinceTap)) * Math.exp(-1.25 * sinceTap) * 1.5 : 0;
      draw();
    }
    if (!signal.aborted) frame = requestAnimationFrame(tick);
  }
  function schedule() {
    cancelAnimationFrame(frame);
    last = 0;
    if (!mounted || signal.aborted || !inView || document.hidden) return;
    if (motion.matches) {
      uniforms.time.value = uniforms.pulse.value = 0;
      sinceTap = Infinity;
      uniforms.pointer.value.set(0, 0);
      target.set(0, 0);
      draw();
    } else frame = requestAnimationFrame(tick);
  }
  function aim(e) {
    if (!inView || motion.matches) return;
    const rect = canvas.getBoundingClientRect();
    target.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      1 - ((e.clientY - rect.top) / rect.height) * 2,
    );
    if (target.length() > 1.4) target.set(0, 0);
    target.clampScalar(-1, 1);
  }
  function reset() {
    down = null;
    target.set(0, 0);
  }
  const opts = { passive: true, signal };
  async function init() {
    slot.append(canvas);
    renderer.debug.onShaderError = () => fail(new Error('Sculpture shader compilation failed'));
    canvas.addEventListener('webglcontextlost', () => fail(new Error('WebGL context lost')), opts);
    const { createSculpture } = await exhibits[settings.id]();
    if (signal.aborted) return;
    addDust(scene, uniforms);
    update = await createSculpture(scene, uniforms, signal);
    if (signal.aborted) return;
    window.addEventListener('pointermove', aim, opts);
    window.addEventListener(
      'pointerdown',
      (e) => {
        if (
          !inView ||
          motion.matches ||
          e.button !== 0 ||
          !e.isPrimary ||
          e.target.closest?.('a,button,input,nav')
        )
          return;
        const r = slot.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
          down = e;
          aim(e);
        }
      },
      opts,
    );
    window.addEventListener(
      'pointerup',
      (e) => {
        if (
          down?.pointerId === e.pointerId &&
          Math.hypot(down.clientX - e.clientX, down.clientY - e.clientY) < 9
        )
          sinceTap = 0;
        down = null;
        if (e.pointerType !== 'mouse') reset();
      },
      opts,
    );
    window.addEventListener('pointercancel', reset, opts);
    document.addEventListener('mouseleave', reset, opts);
    window.addEventListener('blur', reset, opts);
    window.addEventListener('resize', layout, opts);
    document.addEventListener('visibilitychange', schedule, opts);
    motion.addEventListener('change', schedule, opts);
    mounted = true;
    layout();
    if (signal.aborted) return;
    resize.observe(slot);
    visibility.observe(slot);
    onReady();
  }
  init().catch(fail);
  return dispose;
}
