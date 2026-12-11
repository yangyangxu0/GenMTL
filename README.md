# GenMTL project page

Open `index.html` to preview. To publish on GitHub Pages, copy the contents of this folder to the project repository, then select the branch and publishing folder under **Settings → Pages**. No build step is required.

The paper figures come from the [arXiv v1 source archive](https://arxiv.org/src/2611.41576v1). Figures 1, 2(a) and 2(b) use `genMTL6.pdf`, `pascal-vis7.pdf` and `nyud4.pdf`. The front-page example uses all five aligned images from the GenMTL row of Figure 2(b). The citation is available in `genmtl.bib`.

The Cityscapes video pairs 10 seconds of street footage with GenMTL’s semantic segmentation and depth predictions. The RGB panel shows frames 0–169 of the Stuttgart sequence at its native 17 fps. The light-gray overlay marks the filming car’s hood and hood ornament using a hand-drawn mask. The other semantic pixels retain their predicted classes. The video caption links to the unmasked predictions and a separate set of 45 Cityscapes2 validation images. All use the same 20,000-update checkpoint, horizontal-flip averaging for segmentation, single-view depth and a fixed depth scale. Footage from Cordts et al., CVPR 2016. [Cityscapes](https://www.cityscapes-dataset.com/) · [Stuttgart source clip](https://github.com/Sixkplus/TapLab/blob/319801b5f5b3eb343bead74c5c4ffc21ab5236d3/stuttgart_00.avi).

The archived Waymo videos use validation segment `10289507859301986274_4200_000_4220_000`. RGB footage courtesy of Waymo LLC, 2019–2025. [Waymo Open Dataset](https://waymo.com/open/) · [Waymo Dataset License Agreement for Non-Commercial Use](https://waymo.com/open/terms/).

The earlier office example uses an excerpt from the [freiburg1_desk RGB movie](https://webshare.cvg.cit.tum.de/g/rgbd/dataset/freiburg1/rgbd_dataset_freiburg1_desk-rgb.avi) by Jürgen Sturm, Nikolas Engelhard, Felix Endres, Wolfram Burgard and Daniel Cremers, [TUM RGB-D Benchmark](https://cvg.cit.tum.de/data/datasets/rgbd-dataset), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). GenMTL sampled the footage and added four prediction panels.
