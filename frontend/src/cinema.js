/* VAULT v4.1.0 — cinematic 3D scene (Three.js).
   A rotating gold vault door in a drifting gold particle field,
   with cinematic lighting, fog and mouse parallax. Pure
   atmosphere: the canvas sits behind the app, never captures
   input, and if WebGL is unavailable the constructor throws
   CinemaUnavailable so the caller falls back to the CSS
   gradient — the vault still works fully.
   v4.1.0: particles are soft round bokeh dots (canvas sprite,
   not squares), exposure pulled down so the gold never blows
   out, and the door is framed AWAY from the content — hero
   mode floats it high behind the auth card, ambient mode tucks
   a small dim wheel at the right edge so it never crosses a
   form again. */
import * as THREE from "three";

const GOLD = 0xc9a227;
const GOLD_BRIGHT = 0xe3c15a;
const STEEL = 0x1b1b1f;

export class CinemaUnavailable extends Error {
  constructor() {
    super("WebGL is not available in this browser.");
    this.name = "CinemaUnavailable";
  }
}

function goldMaterial(color, roughness = 0.32, metalness = 0.92) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

export class CinematicScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.mode = "hero";
    this.targets = null;
    this.current = null;
    this.raf = 0;
    this.running = false;
    this.pointer = { x: 0, y: 0 };
    this.pointerTarget = { x: 0, y: 0 };
    this.clock = new THREE.Timer();
    this.doorSpin = 0.05;
    this.baseTiltX = 0.14;
    this.baseTiltY = -0.18;
    this.reducedMotion = false;
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      throw new CinemaUnavailable();
    }
    if (!this.renderer.getContext()) throw new CinemaUnavailable();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.95;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000);
    this.scene.fog = new THREE.FogExp2(0x000000, 0.045);

    this.camera = new THREE.PerspectiveCamera(
      55, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.set(0, 0.4, 7.4);

    /* Cinematic lighting — warm gold key, gold rim, soft fill.
       Kept below blow-out: the door should read as brushed
       gold, not a white disc. */
    this.scene.add(new THREE.AmbientLight(0x2a2416, 1.4));
    const key = new THREE.SpotLight(0xffd97a, 700, 40, Math.PI / 5, 0.5, 1.6);
    key.position.set(5, 7, 6);
    this.scene.add(key);
    const rim = new THREE.PointLight(GOLD, 60, 30, 1.8);
    rim.position.set(-5, -2, -2);
    this.scene.add(rim);
    const fill = new THREE.PointLight(0xfff2c0, 25, 25, 2);
    fill.position.set(0, -4, 4);
    this.scene.add(fill);

    this.door = this.buildDoor();
    this.scene.add(this.door);

    this.particles = this.buildParticles();
    this.scene.add(this.particles);

    this.setMode("hero");
    this.current = { ...this.targets };
    this.applyMode(this.current);

    this.onResize = () => this.resize();
    this.onPointer = (e) => {
      this.pointerTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      this.pointerTarget.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    this.onVisibility = () => {
      if (document.hidden) this.stop();
      else if (!this.reducedMotion) this.start();
    };
    window.addEventListener("resize", this.onResize);
    window.addEventListener("pointermove", this.onPointer);
    document.addEventListener("visibilitychange", this.onVisibility);
    this.reducedMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* The vault door: gold ring, bright inner ring, steel disc,
     8 spokes, hub and 12 bolts. */
  buildDoor() {
    const g = new THREE.Group();
    const gold = goldMaterial(GOLD);
    const bright = goldMaterial(GOLD_BRIGHT, 0.25, 0.95);
    const steel = new THREE.MeshStandardMaterial({
      color: STEEL, roughness: 0.45, metalness: 0.85,
    });

    g.add(new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.14, 24, 96), gold));
    g.add(new THREE.Mesh(new THREE.TorusGeometry(1.82, 0.05, 16, 96), bright));
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.78, 1.78, 0.14, 64), steel);
    disc.rotation.x = Math.PI / 2;
    disc.position.z = -0.06;
    g.add(disc);
    for (let i = 0; i < 8; i++) {
      const spoke = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 1.62, 0.1), bright);
      const a = (i / 8) * Math.PI * 2;
      spoke.position.set(Math.sin(a) * 0.95, Math.cos(a) * 0.95, 0.05);
      spoke.rotation.z = -a;
      g.add(spoke);
    }
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.52, 0.52, 0.3, 48), gold);
    hub.rotation.x = Math.PI / 2;
    hub.position.z = 0.12;
    g.add(hub);
    const hubRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.52, 0.06, 16, 48), bright);
    hubRing.position.z = 0.28;
    g.add(hubRing);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const bolt = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 16, 16), bright);
      bolt.position.set(Math.sin(a) * 2.3, Math.cos(a) * 2.3, 0);
      g.add(bolt);
    }
    g.rotation.set(0.14, -0.18, 0);
    return g;
  }

  /* Gold dust: soft round bokeh dots drifting upward, additive
     glow. Each point uses a radial-gradient sprite so the dust
     reads as light, never as square confetti. */
  buildParticles() {
    const count = 500;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 13;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
      const shade = 0.35 + Math.random() * 0.5;
      c.setHex(Math.random() < 0.8 ? GOLD : 0xfff2c0)
        .multiplyScalar(shade);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    /* Soft round sprite: white centre fading to transparent. */
    const cv = document.createElement("canvas");
    cv.width = 64;
    cv.height = 64;
    const ctx = cv.getContext("2d");
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.35, "rgba(255,255,255,0.7)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const sprite = new THREE.CanvasTexture(cv);
    const mat = new THREE.PointsMaterial({
      size: 0.14,
      map: sprite,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geo, mat);
    points.userData.speeds = new Float32Array(count)
      .map(() => 0.05 + Math.random() * 0.12);
    points.userData.sprite = sprite;
    return points;
  }

  /* v5 hero: the landing page has copy left + sign-in right,
     so the door is smaller and floated high-right, crowning
     the page without crossing the hero text or the form.
     ambient: door small, dim and tucked at the far right edge,
     well clear of the centred dashboard column — it must never
     cross a form or a file row again. */
  setMode(mode) {
    this.mode = mode;
    this.targets = mode === "ambient" ? {
      doorScale: 0.42, doorX: 5.8, doorY: -2.7, doorZ: -2.6,
      camZ: 8.2, spin: 0.02, particleOpacity: 0.3,
      tiltX: 0.1, tiltY: -0.12,
    } : {
      doorScale: 0.5, doorX: 3.4, doorY: 2.4, doorZ: -1.5,
      camZ: 8.0, spin: 0.05, particleOpacity: 0.65,
      tiltX: 0.14, tiltY: -0.18,
    };
    if (!this.current) this.current = { ...this.targets };
  }

  applyMode(m) {
    this.door.scale.setScalar(m.doorScale);
    this.door.position.set(m.doorX, m.doorY, m.doorZ);
    this.camera.position.z = m.camZ;
    this.particles.material.opacity = m.particleOpacity;
    this.doorSpin = m.spin;
    this.baseTiltX = m.tiltX;
    this.baseTiltY = m.tiltY;
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  frame() {
    if (!this.running) return;
    this.clock.update();
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.getElapsed();
    /* Ease mode params toward their targets. */
    const k = 1 - Math.exp(-dt * 2.2);
    for (const key of Object.keys(this.targets)) {
      this.current[key] += (this.targets[key] - this.current[key]) * k;
    }
    this.applyMode(this.current);
    /* Door rotation + idle sway. */
    this.door.rotation.z += this.doorSpin * dt;
    this.door.rotation.x = this.baseTiltX + Math.sin(t * 0.18) * 0.03;
    this.door.rotation.y = this.baseTiltY + Math.cos(t * 0.14) * 0.04;
    /* Mouse parallax, lerped so it never jerks. */
    this.pointer.x += (this.pointerTarget.x - this.pointer.x) * 0.04;
    this.pointer.y += (this.pointerTarget.y - this.pointer.y) * 0.04;
    this.camera.position.x = this.pointer.x * 0.45;
    this.camera.position.y = 0.4 - this.pointer.y * 0.3;
    this.camera.lookAt(0, 0.2, 0);
    /* Particles drift upward and wrap. */
    const pos = this.particles.geometry.attributes.position;
    const speeds = this.particles.userData.speeds;
    for (let i = 0; i < speeds.length; i++) {
      let y = pos.getY(i) + speeds[i] * dt;
      if (y > 6.5) y = -6.5;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
    this.particles.rotation.y = Math.sin(t * 0.02) * 0.08;
    this.renderer.render(this.scene, this.camera);
    this.raf = requestAnimationFrame(() => this.frame());
  }

  start() {
    if (this.running) return;
    if (this.reducedMotion) {
      /* One still frame: the scene, no motion. */
      this.applyMode(this.targets);
      this.renderer.render(this.scene, this.camera);
      return;
    }
    this.running = true;
    this.clock.reset();
    this.raf = requestAnimationFrame(() => this.frame());
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  dispose() {
    this.stop();
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("pointermove", this.onPointer);
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        (Array.isArray(obj.material) ? obj.material : [obj.material])
          .forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
      }
    });
    if (this.particles.userData.sprite) this.particles.userData.sprite.dispose();
    this.renderer.dispose();
  }
}
