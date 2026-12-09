# GenMTL project page

Open `index.html` to preview. To publish on GitHub Pages, copy the contents of this folder to the project repository, then select the branch and publishing folder under **Settings → Pages**. No build step is required.

The paper figures come from the [arXiv v1 source archive](https://arxiv.org/src/2611.41576v1). Figures 1, 2(a) and 2(b) use `genMTL6.pdf`, `pascal-vis7.pdf` and `nyud4.pdf`. The front-page example uses all five aligned images from the GenMTL row of Figure 2(b). The citation is available in `genmtl.bib`.

The transfer video uses an excerpt from the [original freiburg1_desk RGB movie](https://webshare.cvg.cit.tum.de/g/rgbd/dataset/freiburg1/rgbd_dataset_freiburg1_desk-rgb.avi) in the [TUM RGB-D Benchmark](https://cvg.cit.tum.de/data/datasets/rgbd-dataset). Credit: Jürgen Sturm, Nikolas Engelhard, Felix Endres, Wolfram Burgard and Daniel Cremers, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). GenMTL sampled the RGB footage and added four prediction panels. Each frame uses the same NYUD-v2 rank-32 checkpoint after 20,000 training updates and 500 low-learning-rate fine-tuning updates.
