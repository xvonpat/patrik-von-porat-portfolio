The Unfinished uses [Marble Bust 01](https://polyhaven.com/a/marble_bust_01) by Rico Cilliers, released by Poly Haven under [CC0](https://polyhaven.com/license).

The three local files are the original glTF geometry buffer, 1K ambient occlusion map and 1K OpenGL normal map. The material, disintegration, lighting and motion are rendered by the site.

## The Butcher

The website uses a reduced mesh derived from the STL supplied by Patrik von Porat. The surface uses the existing front photograph of his printed and hand-painted resin bust (`/images/art/butcher/The_Butcher-2.webp`). The original print file is excluded. The Poly Haven license above applies only to the marble assets.

`butcher.bin` contains 37,642 vertices and two sets of triangle indices. The painted surface uses 76,500 triangles and the copper wireframe uses 9,374. Print supports and hidden interior geometry were filtered before simplification. Ambient occlusion was baked from the full model. The projected photograph covers the front, with shaded resin on surfaces outside the camera view.

The first six little-endian 32-bit words store the PVP1 signature, vertex count, two index counts and the byte lengths of the vertex and first index blocks. All three blocks use Meshopt compression. Each 16-byte vertex stores signed XYZ at 1/16384 scale, a signed normalized 8-bit normal, 8-bit occlusion, normalized 16-bit UVs, an 8-bit visibility weight and one padding byte.
