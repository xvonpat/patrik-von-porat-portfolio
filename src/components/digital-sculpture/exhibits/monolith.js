import * as THREE from 'three';
import { field, params, randomSequence } from './studio';

const TAU = Math.PI * 2;
const sides = 8;

// Each cut is shared by the two solids either side. The fracture closes
// back to the same silhouette after an impulse, without intersecting faces.
function cuts(rand) {
  const profile = [
    [0.84, 0.085, 0.075],
    [0.68, 0.317, 0.057],
    [0.42, 0.361, -0.028],
    [0.24, 0.335, -0.018],
    [-0.015, 0.33, 0.041],
    [-0.26, 0.3, 0.015],
    [-0.452, 0.247, -0.007],
    [-0.77, 0.062, -0.069],
  ];
  const slopes = [1, 0.15, -0.13, -0.09, -0.27, -0.11, -0.36, 0.1];
  return profile.map(([y, r, offset], i) => {
    const phase = i * 0.086 + 0.05;
    const ring = [];
    for (let j = 0; j < sides; j++) {
      const a = phase + (j * TAU) / sides;
      const radius = r * (0.86 + 0.25 * rand());
      const x = Math.cos(a) * radius,
        z = Math.sin(a) * radius;
      ring.push([x + offset, y + x * slopes[i] + 0.051 * (rand() - 0.5) + z * 0.075, z * 0.89]);
    }
    return ring;
  });
}

function facetGeometry(rings) {
  const vertices = [],
    corners = [],
    info = [];
  function triangle(a, b, c, slab, cap) {
    vertices.push(...a, ...b, ...c);
    corners.push(1, 0, 0, 0, 1, 0, 0, 0, 1);
    for (let n = 0; n < 3; n++) info.push(slab, cap);
  }
  for (let i = 0; i < rings.length - 1; i++) {
    const top = rings[i],
      bottom = rings[i + 1];
    for (let j = 0; j < sides; j++) {
      const k = (j + 1) % sides;
      triangle(top[j], top[k], bottom[j], i, 0);
      triangle(bottom[j], top[k], bottom[k], i, 0);
      if (j > 0 && k > 0) {
        if (i % 2 === 0) triangle(top[0], top[j], top[k], i, i === 0 ? 0 : 1);
        if (i % 2 === 1 || i === rings.length - 2)
          triangle(bottom[0], bottom[k], bottom[j], i, i === rings.length - 2 ? 0 : 1);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.setAttribute('corner', new THREE.Float32BufferAttribute(corners, 3));
  geo.setAttribute('piece', new THREE.Float32BufferAttribute(info, 2));
  return geo;
}

const glass = /* glsl */ `
  vec3 reflection(vec3 N, vec3 p) {
    vec3 V=normalize(vec3(-.2*p.xy,1.));
    vec3 R=reflect(-V,N);
    R.xy+=pointer*.29+p.xy*.29;
    float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);
    float strip=abs(R.x+.42*R.y+.39);
    float box=abs(R.y-.31*R.x-.59);
    float k=abs(R.x-.77+.16*R.y);
    vec3 color=vec3(.029,.031,.055)+.055*max(R.y,0.);
    color+=ivory*(.53*exp(-strip*13.)+.46*exp(-strip*73.))*(.48+.52*R.y);
    color+=lilac*(.48*exp(-box*6.)+.26*exp(-box*45.)+.34*rim);
    color+=ice*(.39*exp(-k*12.)+.09*rim);
    color+=vec3(.34,.32,.49)*pow(max(0.,dot(N,normalize(vec3(-.5,.87,.41)))),18.);
    return color*.83;
  }
`;

function crystal(rings, uniforms) {
  const material = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    vertexShader: `${params}
      attribute vec3 corner;
      attribute vec2 piece;
      varying vec3 p,bar,local;
      varying float cap;
      void main(){
        float i=floor(piece.x*.5);
        vec3 q=position;
        float a=pulse*(i-1.5)*.24;
        q.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;
        q.y+=(1.5-i)*(.018+.004*sin(time*.8)+pulse*.084);
        q.x+=sin(i*4.+time*.35)*(.004+.087*pulse);
        q.z+=pulse*.039*cos(i*7.);
        p=(modelMatrix*vec4(q,1.)).xyz;
        local=position; bar=corner; cap=piece.y;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: `${params}
      ${glass}
      varying vec3 p,bar,local;
      varying float cap;
      void main(){
        vec3 N=normalize(cross(dFdx(p),dFdy(p)));
        vec2 uv=vec2(local.x+.37*local.z,local.y);
        float layer=noise(uv*16.)+.42*noise(uv*37.)+.11*noise(uv*87.);
        float vein=pow(.5+.5*sin(layer*6.+uv.y*17.+uv.x*9.),12.);
        vec3 color=reflection(normalize(N+.011*layer),p);
        color+=lilac*(.012*layer+.023*vein)+.012*hash(uv*910.);
        vec3 dist=bar/max(fwidth(bar),vec3(.00001));
        float edge=min(dist.x,min(dist.y,dist.z));
        float tilt=sin(.7*time+6.*p.y+4.*p.x+pointer.x*1.6);
        vec3 tint=mix(lilac,ice,smoothstep(.15,.83,tilt));
        color+=tint*exp(-edge*1.67)*(.14+.53*pow(abs(tilt),18.));
        color+=tint*.38*exp(-edge*.27)*pow(1.-abs(N.z),2.);
        if(cap>.5){
          float r=length(local.xz);
          color=mix(ivory,lilac,smoothstep(.04,.31,r))*(1.36+.19*sin(time+8.*p.y)+pulse);
        }
        gl_FragColor=vec4(color,1.);
      }`,
  });
  return new THREE.Mesh(facetGeometry(rings), material);
}

// A small light source behind each cut creates a soft, local halo.
// The front facets still occlude the central column of light.
function seams(rings, uniforms) {
  const positions = [],
    indices = [],
    coords = [];
  for (let i = 2; i < rings.length - 1; i += 2) {
    for (let j = 0; j < sides; j++) {
      const start = positions.length / 3;
      for (const point of [rings[i][j], rings[i][(j + 1) % sides]]) {
        for (const y of [-1, 1]) {
          positions.push(...point);
          coords.push(y, 2 - i * 0.5);
        }
      }
      indices.push(start, start + 1, start + 2, start + 2, start + 1, start + 3);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(coords, 2));
  geo.setIndex(indices);
  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `${params}
      varying float delta,band;
      void main(){
        band=uv.y; delta=uv.x;
        vec3 q=position;
        q.y+=band*(.018+.004*sin(time*.8)+pulse*.084);
        q.xz*=1.095;
        q.y+=delta*(.113+.062*pulse);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
      }`,
    fragmentShader: `${params}
      varying float delta,band;
      void main(){
        float d=abs(delta);
        float power=(.78+.22*sin(1.32*time+band*2.7))*(1.+pulse*.62);
        gl_FragColor=vec4(lilac+vec3(.58,.46,.39)*exp(-23.*d),power*exp(-4.8*d));
      }`,
  });
  return new THREE.Mesh(geo, mat);
}

function satellites(uniforms, rand) {
  const geo = new THREE.OctahedronGeometry(1);
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `${params}
      varying vec3 n,p;
      void main(){
        vec3 q=(instanceMatrix*vec4(position,1.)).xyz;
        float h=instanceMatrix[3].y;
        float angle=time*(.044+.022*sin(h*30.))+pointer.x*.34;
        mat2 rot=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
        q.xz=rot*q.xz*(1.+pulse*.27);
        q.y+=.036*sin(.61*time+17.*h);
        p=q;n=mat3(instanceMatrix)*normal;n.xz=rot*n.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
      }`,
    fragmentShader: `${params}
      ${glass}
      varying vec3 n,p;
      void main(){
        vec3 color=reflection(normalize(n),p);
        gl_FragColor=vec4(color*1.58+mix(ice,lilac,.5+.5*sin(p.y*18.))*.26,1.);
      }`,
  });
  const pieces = new THREE.InstancedMesh(geo, mat, 82),
    dummy = new THREE.Object3D();
  for (let i = 0; i < pieces.count; i++) {
    const t = rand() * TAU,
      r = 0.48 + rand() * 0.32,
      h = (rand() - 0.5) * 1.24;
    dummy.position.set(r * Math.cos(t), h, r * Math.sin(t));
    dummy.rotation.set(t, rand() * TAU, rand() * TAU);
    const s = 0.005 + 0.044 * rand() ** 4;
    dummy.scale.set(s * 0.49, s * 1.39, s * 0.83);
    dummy.updateMatrix();
    pieces.setMatrixAt(i, dummy.matrix);
  }
  return pieces;
}

export function createSculpture(scene, uniforms) {
  const rand = randomSequence(948),
    rings = cuts(rand);
  const group = new THREE.Group();
  scene.add(group, satellites(uniforms, rand));
  group.add(crystal(rings, uniforms), seams(rings, uniforms));
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(1),
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `${params}
      void main(){gl_FragColor=vec4(.8+.15*sin(time),.54+.33*pulse,1.,1.);}
    `,
    }),
  );
  core.scale.set(0.225, 0.77, 0.21);
  group.add(core);
  field(
    scene,
    uniforms,
    /* glsl */ `
    vec2 q=vec2(p.x,(p.y+.957)*7.);
    float r=length(q);
    float phase=atan(q.y,q.x);
    float lamp=pow(.5+.5*cos(3.*phase+time*.55),4.);
    light+=lilac*(.39+.29*pulse)*exp(-r*r*4.8);
    light+=lilac*.074*exp(-r*r*1.9);
    light+=mix(ice,lilac,.69)*(.2+.8*lamp)*exp(-abs(r-.48)*95.);
    light+=lilac*(.25+.28*lamp)*exp(-abs(r-.505)*122.);
    light+=lilac*exp(-abs(r-.57)*210.)*.23;
    vec2 back=p-vec2(.13,.14);
    light+=lilac*(.17+.24*pulse)*exp(-dot(back,back)*3.);
    light+=ice*.08*exp(-length(p+vec2(.32,.08))*3.);
  `,
  );
  return (time, pointer, pulse) => {
    group.rotation.set(
      0.097 + pointer.y * 0.19,
      time * 0.083 + 0.43 + pointer.x * 0.68,
      -0.205 + 0.037 * Math.sin(0.53 * time),
    );
    group.position.y = 0.044 + 0.027 * Math.sin(0.84 * time) + pulse * 0.04;
  };
}
