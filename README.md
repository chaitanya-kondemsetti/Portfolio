# Chaitanya Kishore — Portfolio

A responsive personal portfolio introducing Chaitanya Kishore, a Computer Science undergraduate, and showcasing selected web and AI projects, education, experience, skills, and contact links.

## Overview

The site is a static, single-page portfolio built with HTML, CSS, and vanilla JavaScript. It includes:

- Introductory hero section and custom CSS illustration
- Selected project links and technology tags
- About, education, internship, certification, and skills sections
- Email, LinkedIn, and GitHub contact links
- Responsive layouts, keyboard skip link, and reduced-motion support
- Scroll-based reveal effects and a subtle pointer interaction on supported desktop browsers

## Tech stack

- HTML5
- CSS3
- JavaScript (no framework or build step)
- Google Fonts (DM Sans and Space Mono; internet access is needed to load these fonts)

## Run locally

No package installation or build is required. Clone the repository and serve the files from the repository root.

### Windows (PowerShell)

```powershell
git clone https://github.com/chaitanya-kondemsetti/Portfolio.git
cd Portfolio
py -m http.server 8000
```

Open <http://localhost:8000> in a browser. If the `py` command is unavailable, install Python 3 and use `python -m http.server 8000`, or open `index.html` directly.

### macOS (Terminal)

```bash
git clone https://github.com/chaitanya-kondemsetti/Portfolio.git
cd Portfolio
python3 -m http.server 8000
```

Open <http://localhost:8000> in a browser. You can also open `index.html` directly.

Stop the local server with `Ctrl+C`.

## Project files

```text
Portfolio/
├── index.html   # Portfolio content and page structure
├── styles.css   # Responsive visual design and animations
├── script.js    # Scroll reveals and pointer interaction
└── LICENSE      # MIT License
```

## Customization

Edit the content and links in `index.html`, visual styles in `styles.css`, and interactions in `script.js`. The site does not require a compilation step; refresh the browser to see changes.

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE) for details.
