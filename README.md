# GenMTL project page

Open `index.html` to preview. To publish on GitHub Pages, copy the contents of this folder to the project repository, then select the branch and publishing folder under **Settings → Pages**. No build step is required.

The paper figures come from the [arXiv v1 source archive](https://arxiv.org/src/2611.41576v1). Figures 1, 2(a) and 2(b) use `genMTL6.pdf`, `pascal-vis7.pdf` and `nyud4.pdf`. The front-page example uses all five aligned images from the GenMTL row of Figure 2(b). The citation is available in `genmtl.bib`.

The Cityscapes player shows predictions for frames 0–169 of the [Stuttgart drive](https://github.com/Sixkplus/TapLab/blob/319801b5f5b3eb343bead74c5c4ffc21ab5236d3/stuttgart_00.avi) at its native 17 fps. A separate video samples 45 independent Cityscapes2 validation images. Both use the same Cityscapes checkpoint at 20,000 updates, horizontal-flip averaging for segmentation, single-view depth, a fixed seven-class palette and one depth scale. Each model output is rendered directly. Footage sourced from [Cityscapes](https://www.cityscapes-dataset.com/), Cordts et al., CVPR 2016.

The street-scene figure pairs a short FRONT-camera excerpt from Waymo validation segment `10289507859301986274_4200_000_4220_000` with four synchronized predictions. GenMTL uses its NYUD-v2 rank-32 checkpoint (20,000 training updates plus 500 low-learning-rate fine-tuning updates) on each frame. The semantic labels use the NYUD-v2 vocabulary. Source: Waymo LLC, [Waymo Open Dataset: An autonomous driving dataset](https://waymo.com/open/), 2019–2025. [Waymo Dataset License Agreement for Non-Commercial Use](https://waymo.com/open/terms/).

The Waymo player switches between raw predictions and a display with temporally stabilized semantic labels at the same playback time. The stabilized view uses neighboring RGB frames to align class predictions before voting. Both videos share the same class palette and the same depth, surface-normal and boundary predictions.

The original-Wan comparison uses the same Waymo excerpt with the pretrained [Wan2.1-T2V-14B](https://huggingface.co/Wan-AI/Wan2.1-T2V-14B) generator. Each task prompt starts from the same noise-corrupted encoding of the RGB clip. The four panels are videos from the original VAE decoder. Colors in this comparison carry no prescribed class IDs or metric units.

The earlier office example uses an excerpt from the [freiburg1_desk RGB movie](https://webshare.cvg.cit.tum.de/g/rgbd/dataset/freiburg1/rgbd_dataset_freiburg1_desk-rgb.avi) by Jürgen Sturm, Nikolas Engelhard, Felix Endres, Wolfram Burgard and Daniel Cremers, [TUM RGB-D Benchmark](https://cvg.cit.tum.de/data/datasets/rgbd-dataset), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). GenMTL sampled the footage and added four prediction panels.
