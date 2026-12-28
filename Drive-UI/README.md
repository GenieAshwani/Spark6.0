# Drive-UI

A browser front end for Drive-Service, built with plain HTML, CSS and JavaScript. There is no build step.

## Run

1. Start Storage-Service (port 8092) and Drive-Service (port 8091).
2. Serve this folder on port 5500. Drive-Service only accepts browser calls from that origin:

   ```bash
   cd Drive-UI
   python -m http.server 5500
   # or: npx serve -l 5500
   ```

3. Open http://localhost:5500

To use another port or host, change `drive.cors.allowed-origins` in Drive-Service's `application.properties`. To point the UI at a different API, edit `config.js`.

## Features

- Browse folders, with breadcrumbs and working browser back/forward
- **New** menu: create a folder, upload files (more than one at a time)
- Drag and drop files onto the page to upload them, with a progress panel
- List and grid layouts; your choice is remembered
- Right-click or ⋮ menu: Open, Download, Delete forever
- Search filters the items in the current folder
- Keyboard: Enter opens or downloads, Delete removes, Esc clears the selection
- Server error messages (e.g. "Folder is not empty") appear in a snackbar
