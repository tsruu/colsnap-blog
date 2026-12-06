# ColSNAP project page

Project page for *ColSNAP: Spatial Matryoshka Training for Multi-Granularity Visual Document Retrieval* (AAAI 2027), by Trishan Singha Roy, Arkadeep Acharya, Vishwajeet Kumar, Jaydeep Sen and Sachindra Joshi. Paper: [arXiv:2608.29951](https://arxiv.org/abs/2608.29951).

Plain HTML, CSS and JavaScript with no build step. GitHub Pages serves the files directly.

Preview from the repository root:

```sh
python3 -m http.server 8766
```

Then open <http://localhost:8766/>.

- `index.html`: the post
- `assets/js/blog.js`: pooling demo and charts; every number is in the `D` object at the top, with its source
- `assets/css/style.css`: styles (fonts load from Google Fonts)
- `assets/vendor/katex/`: KaTeX stylesheet and fonts (MIT licence, see `LICENSE` there). The loss formula is pre-rendered into `index.html`, so no script is loaded at runtime.
