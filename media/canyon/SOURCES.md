# Canyon footer textures

Photo-scanned PBR maps from Poly Haven. Every Poly Haven asset is released under **CC0 1.0** (public domain, no attribution required): https://polyhaven.com/license

| Folder | Poly Haven asset id | Page | Maps used | Sizes here |
| --- | --- | --- | --- | --- |
| `cliff/` | `cliff_side` (Cliff Side; photography James Ray Cock, Dario Barresi; processing Jenelle van Heerden) | https://polyhaven.com/a/cliff_side | diff, nor_gl → `nor`, arm (AO / roughness / metal) | diff + nor 2048², arm 1024² |
| `ground/` | `rocks_ground_02` (Rocks Ground 02; Rob Tuytel) | https://polyhaven.com/a/rocks_ground_02 | col → `diff`, nor_gl → `nor`, arm | 1024² |

Sources (2k JPG, downloaded 2026-11-25 from dl.polyhaven.org) are kept in `assets-src/canyon-tex/<asset id>/`. Converted to WebP with sharp (the conversion script lives outside the project; quality 72–80). Total served size about 1.9 MB.

The rock colour is darkened and graded in the shader (`src/components/canyon/canyonEngine.ts`) to read as basalt; the textures themselves are unmodified apart from resizing.
