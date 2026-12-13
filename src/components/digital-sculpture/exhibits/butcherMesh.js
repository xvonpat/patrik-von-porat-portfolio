import * as THREE from 'three';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

// Compact, little-endian export from the supplied STL. See public/sculptures/CREDITS.md.
export async function decodeButcher(data) {
  const [signature, count, indexCount, wireCount, vertexBytes, indexBytes] = new Uint32Array(data, 0, 6);
  const start = 24 + vertexBytes;
  if (
    signature !== 0x31505650 ||
    count > 65535 ||
    indexCount > 300000 ||
    wireCount > indexCount ||
    wireCount % 3 ||
    indexCount % 3 ||
    start + indexBytes >= data.byteLength
  ) {
    throw new Error('Invalid sculpture buffer');
  }
  await MeshoptDecoder.ready;
  const vertices = new Uint8Array(count * 16);
  const indices = new Uint16Array(indexCount);
  const low = new Uint16Array(wireCount);
  MeshoptDecoder.decodeVertexBuffer(vertices, count, 16, new Uint8Array(data, 24, vertexBytes));
  MeshoptDecoder.decodeIndexBuffer(
    new Uint8Array(indices.buffer),
    indexCount,
    2,
    new Uint8Array(data, start, indexBytes),
  );
  MeshoptDecoder.decodeIndexBuffer(
    new Uint8Array(low.buffer),
    wireCount,
    2,
    new Uint8Array(data, start + indexBytes),
  );
  const view = new DataView(vertices.buffer);
  const position = new Float32Array(count * 3),
    normal = new Int8Array(count * 3);
  const uv = new Uint16Array(count * 2),
    surface = new Uint8Array(count * 2);
  for (let i = 0; i < count; i++) {
    const offset = i * 16;
    for (let k = 0; k < 3; k++) {
      position[i * 3 + k] = view.getInt16(offset + 2 * k, true) / 16384;
      normal[i * 3 + k] = view.getInt8(offset + 6 + k);
    }
    uv[i * 2] = view.getUint16(offset + 10, true);
    uv[i * 2 + 1] = view.getUint16(offset + 12, true);
    surface[i * 2] = vertices[offset + 9]; // Ambient occlusion
    surface[i * 2 + 1] = vertices[offset + 14]; // Visibility from the photograph
  }
  const indexed = new THREE.BufferGeometry();
  indexed.setAttribute('position', new THREE.BufferAttribute(position, 3));
  indexed.setAttribute('normal', new THREE.BufferAttribute(normal, 3, true));
  indexed.setAttribute('uv', new THREE.BufferAttribute(uv, 2, true));
  indexed.setAttribute('surface', new THREE.BufferAttribute(surface, 2, true));
  indexed.setIndex(new THREE.BufferAttribute(indices, 1));

  // Keep the painted surface indexed. Expand only the coarser copper lattice.
  const sparks = new THREE.BufferGeometry();
  sparks.setAttribute('position', indexed.attributes.position);
  const sparse = new THREE.BufferGeometry();
  sparse.setAttribute('position', indexed.attributes.position);
  sparse.setAttribute('surface', indexed.attributes.surface);
  sparse.setIndex(new THREE.BufferAttribute(low, 1));
  const lattice = sparse.toNonIndexed();
  sparse.dispose();
  const corners = new Uint8Array(wireCount * 3);
  for (let i = 0; i < wireCount; i++) corners[i * 3 + (i % 3)] = 1;
  lattice.setAttribute('corner', new THREE.BufferAttribute(corners, 3));
  return { mesh: indexed, lattice, sparks };
}
