(() => {
  if (customElements.get('wonji-figure')) return;
  const THREE_URL = 'https://unpkg.com/three@0.184.0/build/three.module.js';
  let threeP = null;
  const loadThree = () => threeP || (threeP = import(THREE_URL));

  function build(THREE) {
    const g = new THREE.Group(); g.name = 'wonji';
    const M = {
      skin: new THREE.MeshPhysicalMaterial({ name: 'skin', color: 0xE9BC98, roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.4 }),
      hair: new THREE.MeshPhysicalMaterial({ name: 'hair', color: 0x3A1F17, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide }),
      shirt: new THREE.MeshPhysicalMaterial({ name: 'shirt', color: 0xE8D675, roughness: 0.35, clearcoat: 0.7, clearcoatRoughness: 0.2 }),
      black: new THREE.MeshPhysicalMaterial({ name: 'patent', color: 0x0E0E0E, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 }),
      sole: new THREE.MeshStandardMaterial({ name: 'sole', color: 0x151515, roughness: 0.6 }),
      white: new THREE.MeshPhysicalMaterial({ name: 'eyeWhite', color: 0xFBF8F2, roughness: 0.2, clearcoat: 1 }),
      iris: new THREE.MeshPhysicalMaterial({ name: 'iris', color: 0x5A3420, roughness: 0.15, clearcoat: 1 }),
      pupil: new THREE.MeshStandardMaterial({ name: 'pupil', color: 0x0B0706, roughness: 0.2 }),
      shine: new THREE.MeshBasicMaterial({ name: 'shine', color: 0xFFFFFF }),
      brow: new THREE.MeshStandardMaterial({ name: 'brow', color: 0x7A4A32, roughness: 0.7 }),
      lash: new THREE.MeshStandardMaterial({ name: 'lash', color: 0x1A1210, roughness: 0.6 }),
      lip: new THREE.MeshPhysicalMaterial({ name: 'lip', color: 0xE08A7C, roughness: 0.25, clearcoat: 1 }),
      blush: new THREE.MeshBasicMaterial({ name: 'blush', color: 0xF07A6A, transparent: true, opacity: 0.32, depthWrite: false }),
      gold: new THREE.MeshStandardMaterial({ name: 'gold', color: 0xD9A441, roughness: 0.25, metalness: 1 })
    };
    const add = (geo, mat, name, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], parent = g) => {
      const m = new THREE.Mesh(geo, mat); m.name = name;
      m.position.set(...p); m.rotation.set(...r); m.scale.set(...s); parent.add(m); return m;
    };
    const HY = 1.5;
    const head = new THREE.Group(); head.name = 'head'; head.position.y = HY; g.add(head);
    add(new THREE.SphereGeometry(0.55, 64, 48), M.skin, 'face', [0, 0, 0], [0, 0, 0], [1, 0.93, 0.92], head);

    // hair cap with fine ridges
    const cap = new THREE.SphereGeometry(0.6, 96, 40, 0, Math.PI * 2, 0, 1.36);
    const cp = cap.attributes.position;
    for (let i = 0; i < cp.count; i++) {
      const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i);
      const a = Math.atan2(z, x), k = 1 + 0.012 * Math.sin(a * 34) * Math.min(1, (0.6 - y) * 3);
      cp.setXYZ(i, x * k, y, z * k);
    }
    cap.computeVertexNormals();
    add(cap, M.hair, 'hairCap', [0, 0.02, -0.01], [0, 0, 0], [1, 0.97, 0.98], head);

    // long wavy hair (open at the front)
    const prof = [[0.48, 0.46], [0.62, 0.3], [0.65, 0.05], [0.67, -0.3], [0.76, -0.55], [0.86, -0.8], [0.9, -1.05], [0.86, -1.25], [0.74, -1.38], [0.58, -1.42]]
      .map(([r, y]) => new THREE.Vector2(r, y));
    const hairG = new THREE.LatheGeometry(prof, 160, 0.95, Math.PI * 2 - 1.9);
    const hp = hairG.attributes.position;
    for (let i = 0; i < hp.count; i++) {
      const x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
      const a = Math.atan2(x, z), r = Math.hypot(x, z);
      const depth = Math.min(1, Math.max(0, (0.3 - y) / 1.2));
      const nr = r + 0.03 * Math.sin(a * 18) + 0.06 * depth * Math.sin(y * 7 + a * 2.5);
      hp.setXYZ(i, Math.sin(a) * nr, y, Math.cos(a) * nr);
    }
    hairG.computeVertexNormals();
    const hair = add(hairG, M.hair, 'hairLong', [0, 0, -0.04], [0, 0, 0], [1, 1, 0.9], head);
    const strands = new THREE.Group(); strands.name = 'strands'; hair.add(strands);
    const N = 22;
    for (let i = 0; i < N; i++) {
      const a0 = 1.05 + (i / (N - 1)) * (Math.PI * 2 - 2.1);
      const ph = i * 1.7, pts = [];
      for (let k = 0; k <= 14; k++) {
        const u = k / 14, y = 0.38 - u * 1.82;
        const r = 0.6 + 0.3 * Math.sin(Math.min(1, u * 1.25) * Math.PI * 0.62) + 0.05 * Math.sin(u * 9 + ph) * u;
        const a = a0 + 0.09 * Math.sin(u * 8 + ph) * u;
        pts.push(new THREE.Vector3(Math.sin(a) * r, y, Math.cos(a) * r));
      }
      const last = pts[pts.length - 1], ac = a0 + (a0 < Math.PI ? -0.35 : 0.35);
      pts.push(new THREE.Vector3(Math.sin(ac) * 0.8, last.y + 0.04, Math.cos(ac) * 0.8));
      const curve = new THREE.CatmullRomCurve3(pts);
      add(new THREE.TubeGeometry(curve, 96, 0.075 + 0.02 * Math.sin(i * 2.3), 14, false), M.hair, 'strand', [0, 0, 0], [0, 0, 0], [1, 1, 1], strands);
    }

    // eyes
    const eyes = [];
    [-1, 1].forEach(sd => {
      const e = new THREE.Group(); e.name = sd < 0 ? 'eyeR' : 'eyeL';
      e.position.set(sd * 0.2, -0.06, 0.4); head.add(e);
      add(new THREE.SphereGeometry(0.13, 40, 32), M.white, 'sclera', [0, 0, 0], [0, 0, 0], [1, 0.95, 0.55], e);
      add(new THREE.SphereGeometry(0.09, 40, 32), M.iris, 'iris', [0.035, 0, 0.06], [0, 0, 0], [1, 1, 0.6], e);
      add(new THREE.SphereGeometry(0.055, 32, 24), M.pupil, 'pupil', [0.04, 0, 0.098], [0, 0, 0], [1, 1, 0.4], e);
      add(new THREE.SphereGeometry(0.018, 16, 12), M.shine, 'shine', [0.01, 0.035, 0.12], [0, 0, 0], [1, 1, 1], e);
      add(new THREE.TorusGeometry(0.128, 0.014, 8, 40, Math.PI), M.lash, 'lash', [0, 0.004, 0.035], [0, 0, 0], [1, 0.95, 1], e);
      add(new THREE.CapsuleGeometry(0.018, 0.13, 4, 12), M.brow, 'brow', [sd * 0.2, 0.1, 0.47], [0, 0, Math.PI / 2 + sd * 0.12], [1, 1, 0.6], head);
      add(new THREE.SphereGeometry(0.11, 24, 16), M.blush, 'blush', [sd * 0.29, -0.17, 0.39], [0, sd * 0.5, 0], [1, 0.7, 0.3], head);
      eyes.push(e);
    });
    add(new THREE.SphereGeometry(0.034, 24, 16), M.skin, 'nose', [0, -0.16, 0.485], [0, 0, 0], [1, 0.9, 0.8], head);
    add(new THREE.SphereGeometry(0.068, 32, 16), M.lip, 'lips', [0, -0.27, 0.43], [0.2, 0, 0], [1, 0.55, 0.5], head);
    add(new THREE.TorusGeometry(0.045, 0.01, 12, 32), M.gold, 'earring', [0.5, -0.14, 0.1], [0, Math.PI / 2, 0], [1, 1, 1], head);

    // body
    add(new THREE.CylinderGeometry(0.075, 0.085, 0.2, 24), M.skin, 'neck', [0, 1.02, 0]);
    add(new THREE.CylinderGeometry(0.19, 0.25, 0.44, 40), M.shirt, 'torso', [0, 0.84, 0]);
    add(new THREE.SphereGeometry(0.19, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.shirt, 'shoulders', [0, 1.06, 0], [0, 0, 0], [1, 0.35, 1]);
    add(new THREE.BoxGeometry(0.07, 0.05, 0.02), M.black, 'knot', [0.03, 1.02, 0.17], [0.3, 0, 0.1]);
    add(new THREE.BoxGeometry(0.06, 0.16, 0.015), M.black, 'tie', [0.05, 0.92, 0.205], [0.12, 0, 0.18]);
    [-1, 1].forEach(sd => {
      add(new THREE.CylinderGeometry(0.085, 0.1, 0.24, 24), M.shirt, 'sleeve', [sd * 0.25, 0.94, 0], [0, 0, sd * 0.45]);
      add(new THREE.CapsuleGeometry(0.045, 0.26, 6, 16), M.skin, 'arm', [sd * 0.32, 0.68, 0.02], [0, 0, sd * 0.12]);
      add(new THREE.SphereGeometry(0.055, 20, 16), M.skin, 'hand', [sd * 0.34, 0.5, 0.03], [0, 0, 0], [0.8, 1.1, 0.6]);
      add(new THREE.CapsuleGeometry(0.058, 0.16, 6, 16), M.skin, 'leg', [sd * 0.1, 0.2, 0]);
      add(new THREE.CapsuleGeometry(0.085, 0.12, 8, 20), M.black, 'shoe', [sd * 0.11, 0.1, 0.05], [Math.PI / 2, 0, 0], [1, 1, 0.8]);
      add(new THREE.BoxGeometry(0.19, 0.06, 0.32), M.sole, 'sole', [sd * 0.11, 0.03, 0.05]);
    });
    add(new THREE.TorusGeometry(0.05, 0.008, 8, 24), M.gold, 'bracelet', [-0.34, 0.56, 0.03], [Math.PI / 2, 0, 0]);
    add(new THREE.CylinderGeometry(0.25, 0.31, 0.42, 48), M.black, 'skirt', [0, 0.46, 0]);
    return { g, head, eyes, hair };
  }

  class WonjiFigure extends HTMLElement {
    connectedCallback() {
      if (this._init) return; this._init = true;
      Object.assign(this.style, { display: 'block', position: 'absolute', inset: '0', filter: 'drop-shadow(0 18px 22px rgba(38,30,20,.22))' });
      this.canvas = document.createElement('canvas');
      Object.assign(this.canvas.style, { width: '100%', height: '100%', display: 'block', touchAction: 'pan-y' });
      this.appendChild(this.canvas);
      this.mx = 0; this.spin = 0; this.rotY = 0; this.blinkAt = 2.5;
      this.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      loadThree().then(T => this.setup(T)).catch(err => console.warn('three.js failed', err));
    }
    get interactive() { return this.hasAttribute('interactive') || this._interactive; }
    set interactive(v) { this._interactive = !!v; }
    setup(THREE) {
      if (!this.isConnected) return;
      const r = this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
      r.setPixelRatio(Math.min(2, devicePixelRatio));
      r.outputColorSpace = THREE.SRGBColorSpace;
      r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
      const scene = this.scene = new THREE.Scene();
      this.cam = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
      this.cam.position.set(0, 1.06, 6.4); this.cam.lookAt(0, 1.02, 0);
      scene.add(new THREE.HemisphereLight(0xFFF6EA, 0xB89A78, 1.1));
      const key = new THREE.DirectionalLight(0xFFF2E2, 2.6); key.position.set(2.5, 4, 5); scene.add(key);
      const fill = new THREE.DirectionalLight(0xE8F2FF, 0.8); fill.position.set(-4, 1.5, 3); scene.add(fill);
      const rim = new THREE.DirectionalLight(0xFFFFFF, 1.6); rim.position.set(-1, 3, -4); scene.add(rim);
      const spec = new THREE.PointLight(0xFFFFFF, 6, 8); spec.position.set(-1.2, 2.6, 2.4); scene.add(spec);
      const parts = build(THREE); this.parts = parts;
      parts.g.rotation.y = 0.28; scene.add(parts.g);
      this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(this); this.resize();
      this.onMove = e => {
        this.mx = (e.clientX / innerWidth) * 2 - 1;
        if (this.dragging) { this.spin = (e.clientX - this.lx) * 0.012; this.lx = e.clientX; }
      };
      this.onUp = () => { this.dragging = false; };
      this.canvas.addEventListener('pointerdown', e => { if (!this.interactive) return; this.dragging = true; this.lx = e.clientX; this.canvas.style.cursor = 'grabbing'; });
      addEventListener('pointermove', this.onMove); addEventListener('pointerup', this.onUp);
      if (this.interactive) this.canvas.style.cursor = 'grab'; else this.canvas.style.pointerEvents = 'none';
      this.io = new IntersectionObserver(es => { this.visible = es[0].isIntersecting; }); this.io.observe(this);
      this.t0 = performance.now();
      const loop = () => { this.raf = requestAnimationFrame(loop); if (this.visible !== false) this.frame(); };
      loop(); this.frame();
    }
    resize() {
      if (!this.renderer) return;
      const w = this.clientWidth || 1, h = this.clientHeight || 1;
      this.renderer.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
      if (this.parts) this.frame();
    }
    frame() {
      const t = (performance.now() - this.t0) / 1000, p = this.parts;
      if (!this.reduce) {
        if (!this.dragging) this.spin *= 0.94;
        this.rotY += this.spin;
        const follow = this.interactive ? this.mx * 0.45 : 0;
        const target = 0.28 + follow + this.rotY;
        p.g.rotation.y += (target - p.g.rotation.y) * 0.08;
        p.head.rotation.z = Math.sin(t * 0.9) * 0.03;
        p.head.rotation.x = Math.sin(t * 0.7) * 0.02;
        p.hair.rotation.z = Math.sin(t * 1.1 + 0.6) * 0.012;
        const bt = t % 4.2;
        const s = bt > 4.05 ? 0.12 : 1;
        p.eyes.forEach(e => { e.scale.y += (s - e.scale.y) * 0.5; });
      }
      this.renderer.render(this.scene, this.cam);
    }
    disconnectedCallback() {
      cancelAnimationFrame(this.raf);
      this.ro && this.ro.disconnect(); this.io && this.io.disconnect();
      removeEventListener('pointermove', this.onMove); removeEventListener('pointerup', this.onUp);
      if (this.renderer) { this.renderer.dispose(); this.renderer.forceContextLoss(); }
      this._init = false; this.innerHTML = '';
    }
  }
  customElements.define('wonji-figure', WonjiFigure);
})();
