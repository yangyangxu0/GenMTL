# GenMTL project page

A standalone, build-free GitHub Pages site for [Generative Models are Generalist Multi-Task Dense Predictors](https://arxiv.org/abs/2611.41576). Open `index.html` locally, or run `python3 -m http.server 8000` from this directory and visit `http://localhost:8000/` on the same machine.

## Publish on GitHub Pages

1. Create a dedicated GitHub repository, for example `GenMTL`. For a public project site on GitHub Free, choose a public repository.
2. Copy this directory's contents, including `assets/` and `.nojekyll`, to the repository root and commit them to `main`. Keep `index.html` at the root.
3. Under **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.
4. Open the site URL shown under **Settings → Pages** after deployment. With the example repository name, the default address is `https://YOUR-ACCOUNT.github.io/GenMTL/`.

To keep a project page alongside an existing codebase, put the same contents inside its `docs/` directory and choose **/docs** as the publishing folder. [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Sources

Authors, citation and benchmark numbers follow [arXiv v1, Tables 1–3](https://arxiv.org/html/2611.41576v1#S4). The image gallery uses saved GenMTL predictions. NYUD-v2 sample 0774 uses horizontal-flip augmentation for semantic segmentation and single-view predictions for the remaining tasks. PASCAL-Context sample 2009_005185 uses single-view predictions from the 27.5k checkpoint. The benchmark section reports dataset-level results from the paper.
