import * as THREE from 'three';

export const params = /* glsl */ `
  uniform float time, pulse, density;
  uniform vec2 pointer;
  const vec3 lilac = vec3(.64,.39,1.);
  const vec3 ice = vec3(.27,.91,.94);
  const vec3 ivory = vec3(1.,.945,.84);
  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx)*.1031);
    q += dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float noise(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
`;

export function randomSequence(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}

export function field(scene, uniforms, shader) {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.44, 2.44),
    new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
      varying vec2 p;
      void main() {
        p = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
      fragmentShader: `${params}
      varying vec2 p;
      void main() {
        vec3 light = vec3(0.);
        ${shader}
        float brightness = max(max(light.r,light.g),light.b);
        gl_FragColor = vec4(light/max(.001,brightness), brightness*(1.-smoothstep(.99,1.215,length(p))));
      }`,
    }),
  );
  mesh.position.z = -1.5;
  mesh.renderOrder = -3;
  scene.add(mesh);
}

export function addDust(scene, uniforms) {
  const rand = randomSequence(356);
  const positions = [];
  for (let i = 0; i < 1250; i++) {
    const a = rand() * Math.PI * 2,
      r = 0.17 + 0.97 * Math.sqrt(rand());
    positions.push(r * Math.cos(a), r * Math.sin(a), rand() * 1.8 - 0.95);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  scene.add(
    new THREE.Points(
      geo,
      new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `${params}
      varying vec3 color;
      void main() {
        float s = hash(position.xy);
        float a = s*64.+time*(.08+s*.28);
        vec3 q = position;
        q.xy += .027*vec2(sin(a),cos(a*.87)) + pointer*q.z*.035;
        q.xy *= 1.+pulse*.12;
        color = mix(lilac,ice,s)*(.1+.65*s*s)*(.68+.32*cos(a*3.))*(1.-smoothstep(.82,1.18,length(q.xy)));
        gl_PointSize = max(1.,(1.+s*s*2.7)*density);
        gl_Position = projectionMatrix*modelViewMatrix*vec4(q,1.);
      }`,
        fragmentShader: `
      varying vec3 color;
      void main(){
        float brightness=max(.001,max(color.r,max(color.g,color.b)));
        gl_FragColor=vec4(color/brightness,brightness*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5))));
      }`,
      }),
    ),
  );
}
