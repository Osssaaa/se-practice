# Field Notes

Static personal workshop notebook, in Kazakh, Russian and English.

From this directory run `python3 -m http.server 8765`. Open the site and check both section links, all three language buttons and the sample calculator. It stores only language preference in the browser. No backend, packages, external fonts or analytics are required.

Deploy only index.html, style.css, locales.js and app.js to the InfinityFree web root. Check the HTTPS origin independently after uploading.

## Single-file upload

If the host fails to serve a separate asset, run `python3 bundle.py /path/to/upload/index.html` from this directory. Upload the generated HTML as `htdocs/index.html`. The file contains the same CSS and JavaScript and uses CSP hashes for both. Generate it again after editing any of the four source files. Keep the sources in Git.
