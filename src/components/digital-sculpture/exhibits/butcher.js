import * as THREE from 'three';
import { field, params } from './studio';
import { decodeButcher } from './butcherMesh';

const casting = /* glsl */ `${params}
  const vec3 copper=vec3(1.,.43,.17);
  const vec3 amethyst=vec3(.67,.37,1.);
  // Preserve the projection of the camera used to register the painted surface.
  vec3 projectBust(vec3 p) {
    p.xy *= .972/(1.-p.z*.28);
    return p;
  }
  float fracture(vec3 p){
    float edge=.298+.057*sin(time*.45)+pointer.x*.29-pulse*.49;
    float wave=.044*sin(10.*p.y+3.*p.z+.4*time)+.105*(noise(p.xy*7.)-.5);
    return p.x-edge-.115*p.y+wave+.055*(noise(p.xy*23.)-.5);
  }
`;

function paintedResin(texture, uniforms) {
  return new THREE.ShaderMaterial({
    uniforms: { ...uniforms, paint: { value: texture } },
    vertexShader: `${casting}
      attribute vec2 surface;
      varying vec3 n;
      varying vec2 tex,detail;
      varying float split;
      void main(){
        vec3 p=projectBust((modelMatrix*vec4(position,1.)).xyz);
        n=mat3(modelMatrix)*normal;
        tex=uv;detail=surface;
        split=fracture(p);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: `${casting}
      uniform sampler2D paint;
      varying vec3 n;
      varying vec2 tex,detail;
      varying float split;
      void main(){
        vec3 N=normalize(n);
        vec3 original=texture2D(paint,tex).rgb;
        float ao=detail.x;
        if(split>.045) discard;
        vec3 key=normalize(vec3(-.6,.76,.58)+vec3(pointer*.45,0.));
        float ndl=max(0.,dot(N,key));
        float rim=pow(1.-clamp(N.z,0.,1.),2.5);
        float spec=pow(max(0.,dot(N,normalize(key+vec3(0.,0.,1.)))),27.);
        vec3 resin=vec3(.82,.66,.54)*(.22+.77*ndl);
        vec3 pigment=original*(.79+.33*ndl);
        float visibility=smoothstep(.12,.78,detail.y);
        vec3 color=mix(resin,pigment,.83*visibility)*(.23+.84*ao);
        color+=ivory*.095*spec*ao;
        color+=lilac*(.38*rim+.25*pow(max(0.,dot(N,normalize(vec3(-1.,.35,-.3)))),3.))*ao;
        color+=ice*.22*pow(max(0.,dot(N,normalize(vec3(-.77,-.5,-.35)))),3.)*ao;
        color+=copper*(.23+pulse*.18)*exp(-abs(split+.012)*19.);
        // Pick up the painted yellow-green eyes as the viewer approaches.
        float eye=1.-smoothstep(.003,.012,length(vec2(abs(tex.x-.507)-.031,tex.y-.667)));
        color+=vec3(.69,.86,.27)*eye*(.21+.53*pulse)*visibility;
        gl_FragColor=vec4(color*(1.-smoothstep(-.016,.05,split)),1.);
      }`,
  });
}

function copperWire(uniforms) {
  return new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `${casting}
      attribute vec3 corner;
      attribute vec2 surface;
      varying vec3 bar;
      varying float split,ao;
      void main(){
        vec3 p=projectBust((modelMatrix*vec4(position,1.)).xyz);
        bar=corner;ao=surface.x;
        split=fracture(p);
        float s=smoothstep(.04,.52,split);
        p.xy+=s*vec2(.085+.045*sin(p.y*10.+time*.5),.05*cos(p.z*12.+time*.4));
        p.xy+=s*s*(vec2(hash(position.xy),hash(position.yz))-.5)*(.083+.12*pulse);
        p.z+=.021;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: `${casting}
      varying vec3 bar;
      varying float split,ao;
      void main(){
        vec3 edges=smoothstep(vec3(0.),fwidth(bar)*.76,bar);
        float wire=1.-min(edges.x,min(edges.y,edges.z));
        float fade=smoothstep(-.04,.046,split)*(1.-smoothstep(.22,.51,split));
        vec3 alloy=mix(vec3(1.,.57,.29),amethyst,smoothstep(.056,.335,split));
        gl_FragColor=vec4(alloy,wire*fade*(.34+.67*ao));
      }`,
  });
}

function embers(uniforms) {
  return new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `${casting}
      varying vec3 tint;
      varying float power;
      void main(){
        vec3 p=projectBust((modelMatrix*vec4(position,1.)).xyz);
        float d=fracture(p);
        float h=hash(position.xy),seed=hash(position.zy);
        float age=fract(seed+time*(.052+.074*h));
        float spread=smoothstep(.015,.39,d)*(.14+.97*age+.54*pulse);
        p.xyz+=spread*vec3(.13+.38*h,.42*age+.32*sin(h*193.+p.y*4.+time*.44),.35*sin(seed*30.));
        tint=mix(copper,amethyst,h)+ivory*pow(seed,12.);
        power=smoothstep(.07,.24,d)*smoothstep(0.,.16,age)*(1.-smoothstep(.46,1.,age))
          *(1.-smoothstep(.89,1.19,length(p.xy)))*(.29+.49*h+.5*pulse);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        gl_PointSize=max(1.,density*(1.45+1.35*h+3.*pow(seed,21.)));
      }`,
    fragmentShader: `
      varying vec3 tint;
      varying float power;
      void main(){ gl_FragColor=vec4(tint,power*(1.-smoothstep(.04,.5,length(gl_PointCoord-.5)))); }`,
  });
}

export async function createSculpture(scene, uniforms, signal) {
  const [geometry, texture] = await Promise.all([
    fetch('/sculptures/butcher.bin', { signal })
      .then((res) => {
        if (!res.ok) throw new Error('Bust unavailable');
        return res.arrayBuffer();
      })
      .then(decodeButcher),
    new THREE.TextureLoader().loadAsync('/images/art/butcher/The_Butcher-2.webp'),
  ]);
  const { mesh, lattice, sparks } = geometry;
  if (signal.aborted) {
    mesh.dispose();
    lattice.dispose();
    sparks.dispose();
    texture.dispose();
    return;
  }
  const group = new THREE.Group();
  group.add(
    new THREE.Mesh(mesh, paintedResin(texture, uniforms)),
    new THREE.Mesh(lattice, copperWire(uniforms)),
    new THREE.Points(sparks, embers(uniforms)),
  );
  scene.add(group);

  field(
    scene,
    uniforms,
    /* glsl */ `
    vec2 q=p-vec2(-.04,.105);
    float r=length(q), a=atan(q.y,q.x);
    float px=max(.001,fwidth(r));
    float tick=abs(sin(a*96.+time*.56));
    float marks=(1.-smoothstep(.1,.45,tick))*step(.788,r)*step(r,.801+.024*pow(abs(cos(a*12.+time*.07)),30.));
    float ring=exp(-abs(r-.747)/px)+.52*exp(-abs(r-.777)/px);
    vec3 bronze=vec3(1.,.61,.33);
    light+=bronze*(.42*ring+.46*marks)*(.72+.28*cos(a*3.+time*.25));
    light+=vec3(.82,.22,.11)*(.23+.12*pulse)*exp(-4.3*r*r);
    light+=lilac*.14*exp(-5.*dot(q+vec2(.42,.18),q+vec2(.42,.18)));
  `,
  );
  return (time, pointer, pulse) => {
    group.position.set(-0.04, 0.012 + 0.018 * Math.sin(0.53 * time), 0);
    group.rotation.set(
      -0.008 - 0.13 * pointer.y,
      -0.115 + 0.13 * Math.sin(0.3 * time) + 0.4 * pointer.x - 0.15 * pulse,
      0.008,
    );
  };
}
