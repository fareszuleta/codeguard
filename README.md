CodeGuard
=========
A responsive single-page code security scanner demo, built with plain HTML,
CSS, and vanilla JavaScript in one index.html. No framework or package install.

Open index.html directly, or serve its folder with:
  python3 -m http.server 4173

Features
--------
- Multiple-file selection and drag-and-drop; filenames and sizes are displayed.
- Add, remove, clear, and deduplicate files. Demo files are available for testing.
- A five-second scan simulation and fixed, clearly labeled sample results.
- A locally generated, downloadable text report.
- Responsive layouts, keyboard access, reduced-motion support, and docs/privacy dialogs.

Privacy and scope
-----------------
This is a frontend demonstration, not a security scanner engine. File contents
are never read, uploaded, analyzed, or stored. Findings and platform metrics
are illustrative. The form declares POST /api/scan and multipart/form-data,
but JavaScript always prevents submission. Inputs are disabled without JS.
Inter is fetched from Google Fonts; there are no other external dependencies.

Deploy on Render
----------------
Repository: https://github.com/fareszuleta/codeguard
Create a Static Site from this repository, branch main.
Build command: mkdir -p dist && cp index.html dist/index.html
Publish directory: dist
Or create a Render Blueprint using the included render.yaml.
Only index.html is copied to the public deployment directory.
Reference: https://render.com/docs/blueprint-spec

License: MIT. See LICENSE.
