import * as THREE from 'three';
import type { Actor, World } from './engine';

const NOISE = /* glsl */ `
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1, 0)), f.x),
      mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    return noise(p) * 0.6 + noise(p * 2.1 + 7.0) * 0.28 + noise(p * 4.3) * 0.12;
  }
`;

// Scenes are drawn in graphite and silver. Green marks one thing in each: the
// signal worth following.
const PALETTE = /* glsl */ `
  const vec3 GREEN = vec3(0.034, 0.665, 0.323);
  const vec3 SILVER = vec3(0.30, 0.32, 0.33);
  const vec3 WHITE = vec3(0.86, 0.89, 0.89);
`;

/** Instanced lit columns. `height` is GLSL setting `h`, `glow`, and `accent`. */
function columns(
  world: World,
  opts: {
    cols: number;
    rows: number;
    gap: number;
    width: number;
    height: string;
    fog: [number, number];
    uniforms?: Record<string, THREE.IUniform>;
  },
) {
  const { cols, rows, gap, width } = opts;
  const box = new THREE.BoxGeometry(width, 1, width).translate(0, 0.5, 0);
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.index = box.index;
  geometry.attributes = box.attributes;
  const cells = new Float32Array(cols * rows * 3);
  for (let i = 0; i < cols * rows; i++) {
    cells[i * 3] = ((i % cols) - (cols - 1) / 2) * gap;
    cells[i * 3 + 1] = (Math.floor(i / cols) - (rows - 1) / 2) * gap;
    cells[i * 3 + 2] = Math.random();
  }
  geometry.setAttribute('aCell', new THREE.InstancedBufferAttribute(cells, 3));
  geometry.instanceCount = cols * rows;

  const mesh = new THREE.Mesh(
    geometry,
    new THREE.ShaderMaterial({
      uniforms: {
        ...world.uniforms,
        ...opts.uniforms,
        uFog: { value: new THREE.Vector2(...opts.fog) },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aCell;
        uniform float uTime;
        uniform vec2 uPointer;
        varying vec3 vNormal2;
        varying vec2 vUv2;
        varying float vY, vH, vGlow, vDepth, vAccent;
        ${NOISE}
        void main() {
          float x = aCell.x, z = aCell.y, seed = aCell.z, t = uTime;
          float h = 0.1, glow = 0.0, accent = 0.0;
          ${opts.height}
          vec3 p = position;
          p.y *= h;
          p.xz += aCell.xy;
          vec4 view = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * view;
          vNormal2 = normal;
          vUv2 = uv;
          vY = position.y;
          vH = h;
          vGlow = glow;
          vAccent = accent;
          vDepth = -view.z;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec2 uFog;
        varying vec3 vNormal2;
        varying vec2 vUv2;
        varying float vY, vH, vGlow, vDepth, vAccent;
        ${PALETTE}
        void main() {
          // Clamped: edge-on faces extrapolate past the cap and would flare.
          float fromTop = max((1.0 - vY) * vH, 0.0);
          float top = step(0.5, vNormal2.y);
          float side = 0.35 + 0.65 * max(dot(vNormal2, normalize(vec3(-0.5, 0.3, 0.8))), 0.0);

          // Graphite body, catching a little light down its length.
          vec3 color = vec3(0.016, 0.017, 0.018) * side;
          color += SILVER * 0.09 * side * smoothstep(0.0, 2.5, vY * vH);

          // The cap is lit; the sides fall away quickly.
          float bleed = exp(-fromTop * 3.2) * 0.07 + exp(-fromTop * 18.0) * 0.3;
          vec3 light = mix(mix(SILVER, WHITE, smoothstep(0.5, 1.6, vGlow)), GREEN * 1.5, vAccent);
          color += light * bleed * max(vGlow, vAccent) * mix(side * 0.7, 1.0, top);

          // A hairline along the top edge keeps every column crisp.
          vec2 e = min(vUv2, 1.0 - vUv2);
          float rim = 1.0 - smoothstep(0.0, 0.1, min(e.x, e.y));
          color += vec3(0.075, 0.08, 0.082) * rim * top;

          float fog = 1.0 - smoothstep(uFog.x, uFog.y, vDepth);
          gl_FragColor = vec4(color * fog * fog, 1.0);
        }
      `,
    }),
  );
  mesh.frustumCulled = false;
  world.scene.add(mesh);
  return mesh;
}

/** Load climbing across a field of columns, with waves of traffic. */
function terrain(world: World): Actor {
  const uPointer = { value: new THREE.Vector2(0, 14) };
  columns(world, {
    cols: world.small ? 90 : 190,
    rows: world.small ? 54 : 70,
    gap: 0.2,
    width: 0.135,
    fog: [12, 32],
    uniforms: { uPointer },
    height: /* glsl */ `
      float ramp = smoothstep(${world.small ? '-9.0, 7.0' : '-13.0, 13.0'}, x);
      float n = fbm(vec2(x * 0.34 - t * 0.1, z * 0.34 + t * 0.04));
      float ridge = pow(n, 2.2);
      h = 0.06 + ridge * (0.45 + 6.6 * pow(ramp, 1.9)) + seed * 0.12;
      float crest = smoothstep(0.42, 0.82, n);
      float front = mod(t * 3.6, 40.0) - 19.0 + z * 0.35;
      float wave = exp(-pow((x - front) * 0.62, 2.0));
      vec2 d = vec2(x, z) - uPointer;
      float near = exp(-dot(d, d) * 0.32);
      h += wave * (0.12 + ramp * 0.5) + near * 0.5;
      float flicker = 0.6 + 0.4 * sin(t * (1.0 + seed * 2.0) + seed * 40.0);
      // Most columns stay dark; a few on each crest carry the light.
      float lit = step(0.62, seed) * flicker;
      glow = 0.03 + crest * (0.35 + 1.3 * ramp) * (0.3 + 0.9 * lit);
      glow += wave * (0.12 + 0.6 * ramp) * (0.15 + seed * seed) + near * (0.05 + 0.25 * lit);
      accent = step(0.993, seed) * flicker;
    `,
  });

  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.5);
  const ray = new THREE.Raycaster();
  const hit = new THREE.Vector3();
  const base = new THREE.Vector3();
  const look = new THREE.Vector3();
  return {
    bloom: { strength: 0.06, radius: 0.6, threshold: 0.4 },
    resize: (aspect) => {
      world.camera.fov = aspect < 0.8 ? 46 : 34;
      base.set(aspect < 0.8 ? 0 : -1.5, 3.9, 11.5);
      look.set(aspect < 0.8 ? 1 : 0.6, aspect < 0.8 ? 3.9 : 3.1, 0);
    },
    update: (t, pointer) => {
      world.camera.position.set(
        base.x + pointer.x * 0.5 + Math.sin(t * 0.12) * 0.35,
        base.y + pointer.y * 0.2,
        base.z,
      );
      world.camera.lookAt(look);
      world.camera.updateMatrixWorld();
      ray.setFromCamera(pointer, world.camera);
      if (
        pointer.lengthSq() > 0.0001 &&
        pointer.y < 0.1 &&
        ray.ray.intersectPlane(plane, hit)
      )
        uPointer.value.lerp(new THREE.Vector2(hit.x, hit.z), 0.12);
      else uPointer.value.lerp(new THREE.Vector2(0, 14), 0.04);
    },
  };
}

const FIBRE_PATH = /* glsl */ `
  const float GATE = 0.36;
  // aSeed: two disc coordinates, a phase, and a kind (< 0.26 is a duplicate).
  vec3 path(float u, vec4 s, float lane) {
    float x = mix(-9.0, 9.0, u);
    float a = s.x * 6.2831, r = sqrt(s.y);
    vec2 disc = vec2(cos(a), sin(a)) * r;
    vec2 source = disc * vec2(3.1, 3.4) + vec2(sin(s.z * 31.0), cos(s.w * 47.0)) * 0.5;
    vec2 gate = disc * 1.02;
    vec2 end = vec2(lane * 2.15, 0.0) + disc * 0.2;
    float into = smoothstep(0.0, GATE, u);
    float out1 = smoothstep(GATE + 0.05, 0.86, u);
    vec2 yz = mix(source, gate, into);
    yz = mix(yz, end, out1);
    yz += 0.12 * (1.0 - out1) * vec2(sin(u * 9.0 + s.z * 20.0), cos(u * 8.0 + s.x * 20.0));
    return vec3(x, yz);
  }
`;

/** Events as light in fibres: repeats burn out at the gate, the rest sort. */
function fibres(world: World): Actor {
  const count = world.small ? 170 : 340;
  const steps = 110;
  const PULSES = 3;
  const u: number[] = [];
  const seeds: number[] = [];
  const lanes: number[] = [];
  const headSeeds: number[] = [];
  const headLanes: number[] = [];
  const headIndex: number[] = [];
  for (let i = 0; i < count; i++) {
    const seed = [Math.random(), Math.random(), Math.random(), Math.random()];
    const lane = (i % 3) - 1;
    for (let s = 0; s < steps; s++) {
      u.push(s / steps, (s + 1) / steps);
      seeds.push(...seed, ...seed);
      lanes.push(lane, lane);
    }
    for (let p = 0; p < PULSES; p++) {
      headSeeds.push(...seed);
      headLanes.push(lane);
      headIndex.push(p);
    }
  }
  const attr = (data: number[], size: number) =>
    new THREE.Float32BufferAttribute(data, size);
  const shared = {
    uniforms: world.uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  };
  const head = /* glsl */ `
    float headAt(vec4 s, float i, float t) {
      return fract(t * (0.055 + s.z * 0.05) + s.w * 7.0 + i / ${PULSES}.0) * 1.15;
    }
  `;

  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute(
    'position',
    attr(new Array(u.length * 3).fill(0), 3),
  );
  lineGeometry.setAttribute('aU', attr(u, 1));
  lineGeometry.setAttribute('aSeed', attr(seeds, 4));
  lineGeometry.setAttribute('aLane', attr(lanes, 1));
  const lines = new THREE.LineSegments(
    lineGeometry,
    new THREE.ShaderMaterial({
      ...shared,
      vertexShader: /* glsl */ `
        attribute float aU, aLane;
        attribute vec4 aSeed;
        varying float vU;
        varying vec4 vSeed;
        ${FIBRE_PATH}
        void main() {
          vU = aU;
          vSeed = aSeed;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(path(aU, aSeed, aLane), 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        varying float vU;
        varying vec4 vSeed;
        ${PALETTE}
        ${FIBRE_PATH}
        ${head}
        void main() {
          bool duplicate = vSeed.w < 0.26;
          if (duplicate && vU > GATE) discard;
          float past = smoothstep(GATE - 0.01, GATE + 0.05, vU);
          float trail = 0.0;
          for (int i = 0; i < ${PULSES}; i++) {
            float d = headAt(vSeed, float(i), uTime) - vU;
            if (d > 0.0) trail += exp(-d * 26.0);
          }
          vec3 color = mix(SILVER * (duplicate ? 1.0 : 1.7), WHITE * 0.62, past);
          float ends = smoothstep(0.0, 0.1, vU) * smoothstep(1.0, 0.985, vU);
          float rest = mix(0.045, 0.085, past);
          gl_FragColor = vec4(color * (rest + trail * mix(0.45, 0.5, past)) * ends, 1.0);
        }
      `,
    }),
  );
  lines.frustumCulled = false;

  const headGeometry = new THREE.BufferGeometry();
  headGeometry.setAttribute(
    'position',
    attr(new Array(headIndex.length * 3).fill(0), 3),
  );
  headGeometry.setAttribute('aSeed', attr(headSeeds, 4));
  headGeometry.setAttribute('aLane', attr(headLanes, 1));
  headGeometry.setAttribute('aIndex', attr(headIndex, 1));
  const heads = new THREE.Points(
    headGeometry,
    new THREE.ShaderMaterial({
      ...shared,
      vertexShader: /* glsl */ `
        attribute float aIndex, aLane;
        attribute vec4 aSeed;
        uniform float uTime, uDpr;
        varying vec3 vColor;
        ${PALETTE}
        ${FIBRE_PATH}
        ${head}
        void main() {
          float u = headAt(aSeed, aIndex, uTime);
          bool duplicate = aSeed.w < 0.26;
          float burst = 0.0;
          vec3 p = path(min(u, 1.0), aSeed, aLane);
          vColor = mix(WHITE * 0.75, GREEN * 1.5, smoothstep(GATE, GATE + 0.03, u));
          float alive = smoothstep(0.0, 0.06, u) * step(u, 1.0);
          if (duplicate) {
            // A repeat meets the gate and falls away.
            float after = max(u - GATE, 0.0);
            p = path(min(u, GATE), aSeed, aLane);
            burst = smoothstep(0.0, 0.01, after) * exp(-after * 26.0);
            p += vec3(-after * 7.0, normalize(p.yz + 0.001) * after * 9.0);
            vColor = SILVER * (1.6 + burst);
            alive *= after > 0.0 ? exp(-after * 22.0) : 1.0;
          }
          vColor *= alive;
          vec4 view = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * view;
          gl_PointSize = uDpr * (mix(22.0, 46.0, step(GATE, u)) + burst * 14.0) / -view.z;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float core = smoothstep(1.0, 0.0, d);
          gl_FragColor = vec4(vColor * core * core * 1.1, 1.0);
        }
      `,
    }),
  );
  heads.frustumCulled = false;

  // The gate: fine concentric rings, and a collar at the end of each channel.
  const ring = (radius: number, x: number, y: number, strength: number) => {
    const points = Array.from({ length: 129 }, (_, i) => {
      const a = (i / 128) * Math.PI * 2;
      return new THREE.Vector3(
        x,
        y + Math.cos(a) * radius,
        Math.sin(a) * radius,
      );
    });
    return new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({
        color: new THREE.Color(0.9, 0.95, 0.95).multiplyScalar(strength),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
  };
  const gateX = -9 + 18 * 0.36;
  const group = new THREE.Group();
  group.add(lines, heads);
  [1.16, 1.2, 1.24, 1.5, 1.9].forEach((r, i) =>
    group.add(ring(r, gateX, 0, i < 3 ? 0.6 - i * 0.18 : 0.08)),
  );
  [-1, 0, 1].forEach((lane) =>
    [0.24, 0.34].forEach((r, i) =>
      group.add(ring(r, 8.9, lane * 2.15, 0.9 - i * 0.6)),
    ),
  );
  world.scene.add(group);

  return {
    bloom: { strength: 0.06, radius: 0.55, threshold: 0.4 },
    resize: (aspect) => {
      // Keep the whole run, source to channel, inside the frame.
      world.camera.fov = 28;
      const halfWidth = 9.3;
      const fitWidth =
        halfWidth / (Math.tan((14 * Math.PI) / 180) * Math.max(aspect, 0.9));
      world.camera.position.set(0, 0, Math.max(fitWidth, 15));
    },
    update: (t, pointer) => {
      group.rotation.y = -0.34 + pointer.x * 0.1 + Math.sin(t * 0.15) * 0.04;
      group.rotation.x = 0.1 - pointer.y * 0.06;
      world.camera.lookAt(0, 0, 0);
    },
  };
}

/** Entities and relationships: a slowly turning graph with traffic on it. */
function graph(world: World): Actor {
  const group = new THREE.Group();
  const nodes: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < 46; i++) {
    const y = 1 - (i / 45) * 2;
    const r = Math.sqrt(1 - y * y);
    const lift = 1.55 + (i % 4) * 0.16;
    nodes.push(
      new THREE.Vector3(
        Math.cos(golden * i) * r * lift * 1.5,
        y * lift,
        Math.sin(golden * i) * r * lift,
      ),
    );
  }
  const position: number[] = [];
  const along: number[] = [];
  const phase: number[] = [];
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({ j, d: a.distanceTo(b) }))
      .filter(({ j }) => j > i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 3)
      .forEach(({ j }) => {
        const b = nodes[j];
        const p = Math.random();
        position.push(a.x, a.y, a.z, b.x, b.y, b.z);
        along.push(0, 1);
        phase.push(p, p);
      });
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(position, 3),
  );
  geometry.setAttribute('aU', new THREE.Float32BufferAttribute(along, 1));
  geometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(phase, 1));
  const additive = {
    uniforms: world.uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  };
  group.add(
    new THREE.LineSegments(
      geometry,
      new THREE.ShaderMaterial({
        ...additive,
        vertexShader: /* glsl */ `
          attribute float aU, aPhase;
          varying float vU, vPhase, vNear;
          void main() {
            vU = aU;
            vPhase = aPhase;
            vec4 view = modelViewMatrix * vec4(position, 1.0);
            vNear = smoothstep(12.5, 7.0, -view.z);
            gl_Position = projectionMatrix * view;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          varying float vU, vPhase, vNear;
          ${PALETTE}
          void main() {
            float head = fract(uTime * 0.22 + vPhase) * 2.4;
            float d = head - vU;
            float pulse = d > 0.0 ? exp(-d * 5.0) : 0.0;
            vec3 color = SILVER * 0.42 + WHITE * pulse * 0.7;
            gl_FragColor = vec4(color * vNear, 1.0);
          }
        `,
      }),
    ),
  );
  const points = new THREE.BufferGeometry().setFromPoints(nodes);
  group.add(
    new THREE.Points(
      points,
      new THREE.ShaderMaterial({
        ...additive,
        vertexShader: /* glsl */ `
          uniform float uDpr;
          varying float vNear, vKey;
          void main() {
            vec4 view = modelViewMatrix * vec4(position, 1.0);
            vNear = smoothstep(12.5, 7.0, -view.z);
            vKey = step(0.8, fract(position.x * 7.31 + position.y * 3.7));
            gl_Position = projectionMatrix * view;
            gl_PointSize = uDpr * (70.0 + vKey * 60.0) / -view.z;
          }
        `,
        fragmentShader: /* glsl */ `
          varying float vNear, vKey;
          ${PALETTE}
          void main() {
            float d = length(gl_PointCoord - 0.5) * 2.0;
            float dot = smoothstep(0.5, 0.42, d);
            float ring = smoothstep(0.08, 0.0, abs(d - 0.82)) * vKey;
            vec3 color = mix(WHITE * 0.7, GREEN * 1.4, vKey);
            gl_FragColor = vec4(color * (dot + ring * 0.5) * vNear, 1.0);
          }
        `,
      }),
    ),
  );
  world.scene.add(group);
  world.camera.position.set(0, 0, 10);
  return {
    resize: (aspect) => {
      world.camera.fov = aspect < 1.4 ? 34 : 28;
    },
    update: (t, pointer) => {
      group.rotation.y = t * 0.12 + pointer.x * 0.25;
      group.rotation.x = 0.25 - pointer.y * 0.15;
    },
  };
}

/** Interface above, service below, and the calls running between them. */
function layers(world: World): Actor {
  const group = new THREE.Group();
  const levels = [1.35, 0, -1.35];
  levels.forEach((y, index) => {
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 4.6).rotateX(-Math.PI / 2),
      new THREE.ShaderMaterial({
        uniforms: { ...world.uniforms, uLevel: { value: index } },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
          varying vec2 vUv2;
          void main() {
            vUv2 = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime, uLevel;
          varying vec2 vUv2;
          ${NOISE}
          ${PALETTE}
          float line(float d) {
            return 1.0 - smoothstep(0.0, fwidth(d) * 1.4, d);
          }
          void main() {
            vec2 g = vUv2 * 12.0;
            vec2 cell = floor(g), f = fract(g);
            vec2 gd = min(f, 1.0 - f);
            float grid = line(min(gd.x, gd.y));
            vec2 ed = min(vUv2, 1.0 - vUv2);
            float edge = line(min(ed.x, ed.y) - 0.002);
            float on = step(0.86, hash(cell + uLevel * 17.0 + floor(uTime * 0.7 + hash(cell) * 9.0)));
            float inner = step(0.16, min(gd.x, gd.y));
            vec3 color = vec3(0.10, 0.13, 0.13) * grid * 0.55;
            color += SILVER * edge * 1.3;
            color += SILVER * (0.02 + on * inner * 0.32);
            gl_FragColor = vec4(color, 1.0);
          }
        `,
      }),
    );
    plane.position.y = y;
    group.add(plane);
  });

  const position: number[] = [];
  const along: number[] = [];
  const phase: number[] = [];
  for (let i = 0; i < 46; i++) {
    const x = (Math.floor(Math.random() * 12) - 5.5) * (4.6 / 12);
    const z = (Math.floor(Math.random() * 12) - 5.5) * (4.6 / 12);
    const p = Math.random();
    position.push(x, levels[0], z, x, levels[2], z);
    along.push(0, 1);
    phase.push(p, p);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(position, 3),
  );
  geometry.setAttribute('aU', new THREE.Float32BufferAttribute(along, 1));
  geometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(phase, 1));
  group.add(
    new THREE.LineSegments(
      geometry,
      new THREE.ShaderMaterial({
        uniforms: world.uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
          attribute float aU, aPhase;
          varying float vU, vPhase;
          void main() {
            vU = aU;
            vPhase = aPhase;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          varying float vU, vPhase;
          ${PALETTE}
          void main() {
            // Half the calls go down, half come back up.
            float u = vPhase > 0.5 ? vU : 1.0 - vU;
            float d = fract(uTime * 0.3 + vPhase * 5.0) * 1.6 - u;
            float pulse = d > 0.0 ? exp(-d * 9.0) : 0.0;
            vec3 color = vPhase > 0.5 ? WHITE * 0.8 : GREEN * 1.5;
            gl_FragColor = vec4(SILVER * 0.12 + color * pulse * 1.2, 1.0);
          }
        `,
      }),
    ),
  );
  world.scene.add(group);
  world.camera.position.set(0, 4.4, 10);
  return {
    bloom: { strength: 0.06, radius: 0.5, threshold: 0.4 },
    resize: (aspect) => {
      world.camera.fov = aspect < 1.4 ? 42 : 36;
    },
    update: (t, pointer) => {
      group.rotation.y =
        Math.PI / 4 + Math.sin(t * 0.2) * 0.12 + pointer.x * 0.15;
      world.camera.lookAt(0, 0, 0);
    },
  };
}

/** A change reaching one cell, then a few, then everyone. */
function rollout(world: World): Actor {
  columns(world, {
    cols: 34,
    rows: 34,
    gap: 0.2,
    width: 0.15,
    fog: [9, 17],
    uniforms: { uPointer: { value: new THREE.Vector2() } },
    height: /* glsl */ `
      float r = length(vec2(x, z)) + (seed - 0.5) * 0.35;
      float cycle = mod(t, 11.0);
      // Three deliberate stages, each holding before the next begins.
      float reach = 0.25 * smoothstep(0.3, 0.8, cycle)
        + 1.15 * smoothstep(2.6, 3.8, cycle)
        + 5.2 * smoothstep(5.8, 8.2, cycle);
      float reset = 1.0 - smoothstep(10.0, 10.9, cycle);
      float on = smoothstep(reach, reach - 0.22, r) * reset;
      float edge = exp(-pow((r - reach) * 3.6, 2.0)) * reset * step(0.05, reach);
      h = 0.1 + seed * 0.05 + on * 0.3 + edge * 0.75;
      glow = on * (0.25 + 0.6 * step(0.6, seed) * seed);
      accent = clamp(edge * 1.2, 0.0, 1.0);
    `,
  });
  world.camera.position.set(0, 5.4, 9);
  return {
    bloom: { strength: 0.06, radius: 0.55, threshold: 0.4 },
    resize: (aspect) => {
      world.camera.fov = aspect < 1.4 ? 34 : 27;
    },
    update: (t, pointer) => {
      const a = Math.PI / 4 + pointer.x * 0.12;
      world.camera.position.set(
        Math.sin(a) * 9,
        5.4 + pointer.y * 0.4,
        Math.cos(a) * 9,
      );
      world.camera.lookAt(0, 0, 0);
    },
  };
}

/** Stacked signals. Launch is the bright line; the story is what follows. */
function signals(world: World): Actor {
  const rows = 34;
  const steps = 260;
  const position: number[] = [];
  const row: number[] = [];
  for (let r = 0; r < rows; r++)
    for (let s = 0; s < steps; s++)
      for (const k of [s, s + 1]) {
        position.push((k / steps) * 9 - 4.5, 0, 2.4 - r * 0.17);
        row.push(r);
      }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(position, 3),
  );
  geometry.setAttribute('aRow', new THREE.Float32BufferAttribute(row, 1));
  const LAUNCH = -2.1;
  const lines = new THREE.LineSegments(
    geometry,
    new THREE.ShaderMaterial({
      uniforms: world.uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute float aRow;
        uniform float uTime;
        varying float vLift, vX, vRow;
        ${NOISE}
        void main() {
          vec3 p = position;
          float after = smoothstep(${LAUNCH.toFixed(1)}, 4.5, p.x);
          float n = fbm(vec2(p.x * 1.5 - uTime * 0.55, aRow * 0.31));
          float fine = noise(vec2(p.x * 9.0 - uTime * 2.0, aRow * 3.0));
          vLift = pow(n, 2.0) * (0.12 + 3.0 * pow(after, 0.8)) + fine * 0.05;
          p.y = vLift - 0.6;
          vX = p.x;
          vRow = aRow / ${rows}.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vLift, vX, vRow;
        ${PALETTE}
        void main() {
          float past = smoothstep(${LAUNCH.toFixed(1)}, ${(LAUNCH + 0.5).toFixed(1)}, vX);
          vec3 color = SILVER * mix(0.35, 0.55 + 1.1 * smoothstep(0.2, 1.5, vLift), past);
          // One measure is being followed through all the others.
          float followed = step(abs(vRow * ${rows}.0 - 9.0), 0.5);
          color = mix(color, GREEN * mix(0.5, 1.7, past), followed);
          float ends = smoothstep(4.5, 3.4, abs(vX));
          gl_FragColor = vec4(color * ends * (1.0 - vRow * 0.75), 1.0);
        }
      `,
    }),
  );
  lines.frustumCulled = false;
  const launch = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(LAUNCH, -0.6, 2.6),
      new THREE.Vector3(LAUNCH, 1.5, 2.6),
      new THREE.Vector3(LAUNCH, 1.5, -3.4),
      new THREE.Vector3(LAUNCH, -0.6, -3.4),
    ]),
    new THREE.LineBasicMaterial({ color: new THREE.Color(0.45, 0.5, 0.5) }),
  );
  world.scene.add(lines, launch);
  return {
    bloom: { strength: 0.06, radius: 0.6, threshold: 0.4 },
    resize: (aspect) => {
      world.camera.fov = aspect < 1.4 ? 38 : 30;
    },
    update: (t, pointer) => {
      world.camera.position.set(
        -2.6 + pointer.x * 0.5,
        3.4 + pointer.y * 0.3,
        9.4,
      );
      world.camera.lookAt(0, 0.1, 0);
    },
  };
}

export const scenes = { terrain, fibres, graph, layers, rollout, signals };
export type SceneId = keyof typeof scenes;
