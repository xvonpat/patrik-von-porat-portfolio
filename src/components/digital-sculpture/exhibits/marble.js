import * as THREE from 'three';
import { field, params, randomSequence } from './studio';

// Poly Haven Marble Bust 01, original glTF buffers. See public/sculptures/CREDITS.md.
function readBust(data) {
  const indexed = new THREE.BufferGeometry();
  indexed.setAttribute('position', new THREE.BufferAttribute(new Float32Array(data, 0, 29238), 3));
  indexed.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(data, 116952, 29238), 3));
  indexed.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(data, 233904, 19492), 2));
  indexed.setIndex(new THREE.BufferAttribute(new Uint16Array(data, 311872, 52368), 1));
  indexed.translate(0, -0.222, 0).scale(3.83, 3.83, 3.83);
  indexed.computeTangents();
  const geo = indexed.toNonIndexed();
  indexed.dispose();
  const corners = new Float32Array(geo.attributes.position.count * 3);
  for (let i = 0; i < corners.length; i += 3) corners[i + ((i / 3) % 3)] = 1;
  geo.setAttribute('corner', new THREE.BufferAttribute(corners, 3));
  return geo;
}

const fracture = /* glsl */ `
  float boundary(vec3 p){
    float edge=.13+.067*sin(time*.45)+pointer.x*.28-pulse*.41;
    return p.x-.24*p.y-edge+.075*sin(9.*p.y+3.*p.z+time*.21)
      +.15*(noise(p.xy*7.)-.5)+.058*(noise(p.xy*25.)-.5);
  }
`;

function scatter(geometry, uniforms) {
  const rand = randomSequence(3781);
  const points = [],
    pos = geometry.attributes.position;
  const v = new THREE.Vector3();
  // Barycentric samples follow the actual fracture surface all the way around the bust.
  for (let i = 0; i < pos.count; i += 3) {
    const a = new THREE.Vector3().fromBufferAttribute(pos, i);
    const b = new THREE.Vector3().fromBufferAttribute(pos, i + 1).sub(a);
    const c = new THREE.Vector3().fromBufferAttribute(pos, i + 2).sub(a);
    const samples = Math.min(18, Math.ceil(new THREE.Vector3().crossVectors(b, c).length() * 1400));
    for (let n = 0; n < samples; n++) {
      const u = Math.sqrt(rand()),
        w = rand();
      v.copy(a)
        .addScaledVector(b, u * w)
        .addScaledVector(c, u * (1 - w));
      points.push(v.x, v.y, v.z);
    }
  }
  const particles = new THREE.BufferGeometry();
  particles.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  return new THREE.Points(
    particles,
    new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `${params}
      ${fracture}
      varying vec3 color;
      void main(){
        vec3 q=(modelMatrix*vec4(position,1.)).xyz;
        float d=boundary(q);
        float seed=hash(position.xy), h=hash(position.zy);
        float t=fract(seed+time*(.047+.05*h));
        float r=smoothstep(.03,.38,d)*(.07+.89*t)+pulse*max(0.,d)*.52;
        q.x+=r*(.2+.49*h);
        q.y+=r*(.23*sin(time*.42+7.*q.y+q.x*3.)+.42*(h-.32)+.28*sin(seed*400.));
        q.z+=r*cos(seed*21.)*.28;
        color=mix(lilac,ice,h*h)*(.36+.51*seed+.43*pulse)+ivory*pow(h,14.);
        color*=smoothstep(.0,.13,d)*smoothstep(0.,.16,t)*(1.-smoothstep(.58,1.,t))*(1.-smoothstep(.83,1.15,length(q.xy)));
        gl_PointSize=max(1.,density*(1.15+1.6*h+2.*pow(seed,18.)));
        gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
      }`,
      fragmentShader: `
      varying vec3 color;
      void main(){
        float brightness=max(.001,max(color.r,max(color.g,color.b)));
        gl_FragColor=vec4(color/brightness,brightness*(1.-smoothstep(.12,.5,length(gl_PointCoord-.5))));
      }`,
    }),
  );
}

export async function createSculpture(scene, uniforms, signal) {
  const loader = new THREE.TextureLoader();
  const [data, ao, detail] = await Promise.all([
    fetch('/sculptures/marble.bin', { signal }).then((r) => {
      if (!r.ok) throw new Error('Marble geometry unavailable');
      return r.arrayBuffer();
    }),
    loader.loadAsync('/sculptures/marble-ao.jpg'),
    loader.loadAsync('/sculptures/marble-normal.jpg'),
  ]);
  if (signal.aborted) {
    ao.dispose();
    detail.dispose();
    return;
  }
  ao.flipY = detail.flipY = false;
  const geometry = readBust(data);
  const form = new THREE.Group();
  scene.add(form);
  const stone = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, aoMap: { value: ao }, normalMap: { value: detail } },
    vertexShader: `${params}
      ${fracture}
      attribute vec3 corner;
      attribute vec4 tangent;
      varying vec3 n,t,b,bar,p;
      varying vec2 tex;
      varying float split;
      void main(){
        mat3 rot=mat3(modelMatrix);
        n=rot*normal;
        t=rot*tangent.xyz;
        b=cross(n,t)*tangent.w;
        tex=uv;bar=corner;
        p=(modelMatrix*vec4(position,1.)).xyz;
        split=boundary(p);
        float s=smoothstep(.015,.38,split);
        p+=s*vec3(.21+.08*sin(p.y*6.+time*.5),.09*cos(p.z*8.+time*.35),.06);
        p.xy+=s*s*(vec2(hash(position.xy),hash(position.yz))-.5)*(.17+.16*pulse);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: `${params}
      uniform sampler2D aoMap,normalMap;
      varying vec3 n,t,b,bar,p;
      varying vec2 tex;
      varying float split;
      void main(){
        vec3 edge=smoothstep(vec3(.0),fwidth(bar)*.82,bar);
        float wire=1.-min(edge.x,min(edge.y,edge.z));
        float cut=smoothstep(-.032,.085,split);
        float fade=1.-smoothstep(.105,.395,split);
        if(split>.395 || (split>.085 && wire*fade<.07))discard;
        vec3 mapped=texture2D(normalMap,tex).xyz*2.-1.;
        vec3 N=normalize(n*mapped.z+(t*mapped.x+b*mapped.y)*.86);
        float ao=texture2D(aoMap,tex).r;
        vec3 key=normalize(vec3(-.69,.75,.49)+vec3(pointer*.26,0.));
        float diffuse=max(0.,dot(N,key)*.86+.14);
        float rim=pow(1.-max(0.,N.z),3.);
        vec3 stone=ivory*(.12+.79*diffuse)*(.19+.89*ao);
        stone+=lilac*(.12+.7*pow(max(0.,dot(N,normalize(vec3(.96,.43,-.18)))),2.))*ao;
        stone+=ice*.64*pow(max(0.,dot(N,normalize(vec3(-.9,-.63,-.24)))),3.);
        stone+=rim*.24*vec3(.65,.76,1.);
        stone+=.038*(hash(gl_FragCoord.xy)-.5);
        vec3 metal=mix(lilac,ice,smoothstep(.03,.32,split));
        stone+=metal*.26*exp(-abs(split+.015)*22.);
        vec3 lattice=metal*(wire*1.3+.045)*fade;
        gl_FragColor=vec4(mix(stone,lattice,cut),1.);
      }`,
  });
  form.add(new THREE.Mesh(geometry, stone), scatter(geometry, uniforms));
  field(
    scene,
    uniforms,
    /* glsl */ `
    vec2 q=p-vec2(-.04,.21);
    float r=length(q);
    float a=atan(q.y,q.x);
    float tick=abs(sin(a*90.+time*.84));
    float pixel=max(.001, fwidth(r));
    float rings=exp(-abs(r-.638)/pixel)+.57*exp(-abs(r-.674)/pixel);
    float marks=(1.-smoothstep(.13,.43,tick))*step(.682,r)*step(r,.694+.02*pow(abs(cos(a*10.+time*.09333)),30.));
    light+=vec3(.91,.78,.62)*(.36*rings+.39*marks);
    light+=.17*lilac*exp(-4.*dot(q,q));
    light+=.079*ice*exp(-7.*dot(p+.36,p+.36));
  `,
  );
  return (time, pointer, pulse) => {
    form.position.set(0.03, 0.008 + 0.018 * Math.sin(time * 0.49), 0);
    form.rotation.set(
      0.055 - pointer.y * 0.12,
      -0.58 + 0.09 * Math.sin(time * 0.28) + pointer.x * 0.38 - pulse * 0.12,
      0.008,
    );
  };
}
