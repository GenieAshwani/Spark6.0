(() => {
  "use strict";

  const API = (window.DRIVE_API || "http://localhost:8091/api").replace(/\/$/, "");
  const ROOT = { id: null, name: "My Drive" };

  const state = {
    path: [ROOT],
    items: [],
    view: localStorage.getItem("drive.view") || "list",
    query: "",
    selected: null,
    loading: false,
  };

  const $ = (id) => document.getElementById(id);
  const el = {
    items: $("items"), crumbs: $("breadcrumbs"), search: $("search"),
    menu: $("menu"), fileInput: $("file-input"), content: $("content"),
    drop: $("drop-overlay"), dropTarget: $("drop-target"),
    modal: $("modal"), modalForm: $("modal-form"), modalTitle: $("modal-title"),
    modalText: $("modal-text"), modalInput: $("modal-input"), modalOk: $("modal-ok"),
    modalCancel: $("modal-cancel"), uploads: $("uploads"), uploadsList: $("uploads-list"),
    uploadsTitle: $("uploads-title"), snackbar: $("snackbar"),
  };

  /* ---------------- icons ---------------- */
  const P = {
    folder: "M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z",
    doc: "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z",
    image: "M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z",
    video: "M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z",
    audio: "M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z",
    pdf: "M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z",
    archive: "M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-2 6h-2v2h2v2h-2v2h-2v-2h2v-2h-2v-2h2v-2h-2V8h2v2h2v2z",
    more: "M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z",
    download: "M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z",
    trash: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
    open: "M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z",
    newFolder: "M20 6h-8l-2-2H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-1 8h-3v3h-2v-3h-3v-2h3V9h2v3h3v2z",
    upload: "M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z",
    chevron: "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
    emptyFolder: "M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z",
  };
  const svg = (path, color) =>
    `<svg viewBox="0 0 24 24"${color ? ` style="color:${color}"` : ""}><path d="${path}"/></svg>`;

  function iconFor(item) {
    if (item.kind === "FOLDER") return svg(P.folder, "#444746");
    const type = (item.mediaType || "").toLowerCase();
    const ext = (item.name.split(".").pop() || "").toLowerCase();
    if (type.startsWith("image/")) return svg(P.image, "#d93025");
    if (type.startsWith("video/")) return svg(P.video, "#d93025");
    if (type.startsWith("audio/")) return svg(P.audio, "#d93025");
    if (type === "application/pdf" || ext === "pdf") return svg(P.pdf, "#ea4335");
    if (/zip|rar|7z|tar|gzip/.test(type) || ["zip", "rar", "7z", "tar", "gz"].includes(ext)) return svg(P.archive, "#5f6368");
    if (/sheet|excel|csv/.test(type) || ["xls", "xlsx", "csv"].includes(ext)) return svg(P.doc, "#1e8e3e");
    if (/presentation|powerpoint/.test(type) || ["ppt", "pptx"].includes(ext)) return svg(P.doc, "#f9ab00");
    return svg(P.doc, "#4285f4");
  }

  /* ---------------- helpers ---------------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function formatSize(bytes) {
    if (bytes == null) return "—";
    if (bytes < 1024) return `${bytes} bytes`;
    const units = ["KB", "MB", "GB"];
    let v = bytes / 1024, i = 0;
    while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
    return `${v < 10 ? v.toFixed(1) : Math.round(v)} ${units[i]}`;
  }

  function formatDate(iso) {
    if (!iso) return "—";
    const d = new Date(iso), now = new Date();
    if (d.toDateString() === now.toDateString())
      return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    return d.toLocaleDateString([], { month: "short", day: "numeric", year: d.getFullYear() === now.getFullYear() ? undefined : "numeric" });
  }

  async function errorMessage(res) {
    try {
      const body = await res.json();
      return body.detail || body.message || body.title || `${res.status} ${res.statusText}`;
    } catch {
      return `${res.status} ${res.statusText}`;
    }
  }

  async function api(path, options = {}) {
    let res;
    try {
      res = await fetch(API + path, options);
    } catch {
      throw new Error("Can't reach Drive-Service at " + API);
    }
    if (!res.ok) throw new Error(await errorMessage(res));
    return res.status === 204 ? null : res.json();
  }

  let snackTimer;
  function toast(message) {
    el.snackbar.textContent = message;
    el.snackbar.classList.add("show");
    clearTimeout(snackTimer);
    snackTimer = setTimeout(() => el.snackbar.classList.remove("show"), 4000);
  }

  const currentFolder = () => state.path[state.path.length - 1];

  /* ---------------- data ---------------- */
  async function load() {
    state.loading = true;
    state.selected = null;
    render();
    try {
      const id = currentFolder().id;
      state.items = await api(`/items${id ? `?parentId=${encodeURIComponent(id)}` : ""}`);
    } catch (e) {
      state.items = [];
      toast(e.message);
    } finally {
      state.loading = false;
      render();
    }
  }

  function openFolder(item) {
    state.path = [...state.path, { id: item.id, name: item.name }];
    history.pushState({ path: state.path }, "", `#${item.id}`);
    state.query = el.search.value = "";
    load();
  }

  function goTo(index) {
    if (index === state.path.length - 1) return;
    state.path = state.path.slice(0, index + 1);
    const id = currentFolder().id;
    history.pushState({ path: state.path }, "", id ? `#${id}` : "#");
    state.query = el.search.value = "";
    load();
  }

  function download(item) {
    // The server answers with Content-Disposition: attachment, so the browser saves the file.
    const a = document.createElement("a");
    a.href = `${API}/files/${encodeURIComponent(item.id)}`;
    a.download = item.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function createFolder() {
    const name = await dialog({ title: "New folder", input: "Untitled folder", ok: "Create" });
    if (name == null) return;
    try {
      await api("/folders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), parentId: currentFolder().id }),
      });
      toast(`Folder "${name.trim()}" created`);
      load();
    } catch (e) {
      toast(e.message);
    }
  }

  async function remove(item) {
    const ok = await dialog({
      title: `Delete ${item.kind === "FOLDER" ? "folder" : "file"}?`,
      text: `"${item.name}" will be deleted forever. This can't be undone.`,
      ok: "Delete", danger: true,
    });
    if (ok == null) return;
    try {
      await api(`/items/${encodeURIComponent(item.id)}`, { method: "DELETE" });
      toast(`"${item.name}" deleted`);
      load();
    } catch (e) {
      toast(e.message);
    }
  }

  /* ---------------- uploads ---------------- */
  let uploadsActive = 0;

  function uploadFiles(files) {
    const target = currentFolder();
    [...files].forEach((file) => uploadOne(file, target));
  }

  function uploadOne(file, target) {
    el.uploads.hidden = false;
    uploadsActive++;
    updateUploadsTitle();

    const li = document.createElement("li");
    li.innerHTML = `${iconFor({ kind: "FILE", name: file.name, mediaType: file.type })}
      <div class="u-name"><div>${esc(file.name)}</div><div class="progress"><div></div></div></div>
      <span class="u-state">0%</span>`;
    el.uploadsList.prepend(li);
    const bar = li.querySelector(".progress div");
    const status = li.querySelector(".u-state");

    const finish = (ok, message) => {
      uploadsActive--;
      updateUploadsTitle();
      status.textContent = message;
      status.className = `u-state ${ok ? "ok" : "err"}`;
      li.querySelector(".progress").remove();
      if (!ok) toast(`${file.name}: ${message}`);
      if (ok && currentFolder().id === target.id) load();
    };

    const form = new FormData();
    form.append("file", file);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API}/files${target.id ? `?parentId=${encodeURIComponent(target.id)}` : ""}`);
    xhr.upload.onprogress = (e) => {
      if (!e.lengthComputable) return;
      const pct = Math.round((e.loaded / e.total) * 100);
      bar.style.width = pct + "%";
      status.textContent = pct + "%";
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) return finish(true, "Done");
      let msg = `${xhr.status} ${xhr.statusText}`;
      try { const b = JSON.parse(xhr.responseText); msg = b.detail || b.title || msg; } catch { /* not JSON */ }
      if (xhr.status === 413) msg = "File is larger than 10 MB";
      finish(false, msg);
    };
    xhr.onerror = () => finish(false, "Network error");
    xhr.send(form);
  }

  function updateUploadsTitle() {
    el.uploadsTitle.textContent = uploadsActive > 0
      ? `Uploading ${uploadsActive} item${uploadsActive > 1 ? "s" : ""}`
      : "Uploads complete";
  }

  /* ---------------- rendering ---------------- */
  function visibleItems() {
    const q = state.query.trim().toLowerCase();
    return state.items
      .filter((i) => !q || i.name.toLowerCase().includes(q))
      .sort((a, b) => (a.kind === b.kind ? a.name.localeCompare(b.name) : a.kind === "FOLDER" ? -1 : 1));
  }

  function render() {
    renderCrumbs();
    $("view-list").classList.toggle("active", state.view === "list");
    $("view-grid").classList.toggle("active", state.view === "grid");
    el.dropTarget.textContent = currentFolder().name;

    if (state.loading && state.items.length === 0) {
      el.items.innerHTML = `<div class="loading">Loading…</div>`;
      return;
    }
    const items = visibleItems();
    if (items.length === 0) {
      el.items.innerHTML = state.query
        ? `<div class="empty"><div>${svg(P.emptyFolder)}<h3>No results</h3><p>Nothing in this folder matches "${esc(state.query)}"</p></div></div>`
        : `<div class="empty"><div>${svg(P.emptyFolder)}<h3>Drop files here</h3><p>or use the "New" button</p></div></div>`;
      return;
    }
    el.items.innerHTML = state.view === "list" ? listHtml(items) : gridHtml(items);
  }

  function renderCrumbs() {
    el.crumbs.innerHTML = state.path.map((p, i) => {
      const last = i === state.path.length - 1;
      return `${i ? svg(P.chevron).replace("<svg", '<svg class="crumb-sep"') : ""}
        <button class="crumb${last ? " current" : ""}" data-crumb="${i}">${esc(p.name)}</button>`;
    }).join("");
  }

  function listHtml(items) {
    const rows = items.map((i) => `
      <tr class="row${state.selected === i.id ? " selected" : ""}" data-id="${esc(i.id)}">
        <td class="name"><div class="name-cell">${iconFor(i)}<span title="${esc(i.name)}">${esc(i.name)}</span></div></td>
        <td class="col-owner"><span class="owner"><span class="avatar">M</span>me</span></td>
        <td>${formatDate(i.createdAt)}</td>
        <td class="col-size">${i.kind === "FOLDER" ? "—" : formatSize(i.size)}</td>
        <td class="actions"><button class="icon-btn small" data-more="${esc(i.id)}" title="More actions">${svg(P.more)}</button></td>
      </tr>`).join("");
    return `<table class="list">
      <thead><tr><th>Name</th><th class="col-owner">Owner</th><th>Date created</th><th class="col-size">File size</th><th></th></tr></thead>
      <tbody>${rows}</tbody></table>`;
  }

  function gridHtml(items) {
    const folders = items.filter((i) => i.kind === "FOLDER");
    const files = items.filter((i) => i.kind !== "FOLDER");
    const card = (i, preview) => `
      <div class="card${state.selected === i.id ? " selected" : ""}" data-id="${esc(i.id)}">
        <div class="card-head">${iconFor(i)}<span title="${esc(i.name)}">${esc(i.name)}</span>
          <button class="icon-btn small" data-more="${esc(i.id)}" title="More actions">${svg(P.more)}</button></div>
        ${preview ? `<div class="card-preview">${iconFor(i)}</div>` : ""}
      </div>`;
    return (folders.length ? `<div class="section-title">Folders</div><div class="grid">${folders.map((i) => card(i, false)).join("")}</div>` : "")
      + (files.length ? `<div class="section-title">Files</div><div class="grid">${files.map((i) => card(i, true)).join("")}</div>` : "");
  }

  /* ---------------- context menu ---------------- */
  function showMenu(x, y, entries) {
    el.menu.innerHTML = entries.map((e, idx) => e === "-" ? "<hr>"
      : `<button data-idx="${idx}" class="${e.danger ? "danger" : ""}">${svg(e.icon)}<span>${esc(e.label)}</span></button>`).join("");
    el.menu._entries = entries;
    el.menu.classList.add("show");
    const r = el.menu.getBoundingClientRect();
    el.menu.style.left = Math.max(8, Math.min(x, innerWidth - r.width - 8)) + "px";
    el.menu.style.top = Math.max(8, Math.min(y, innerHeight - r.height - 8)) + "px";
  }
  const hideMenu = () => el.menu.classList.remove("show");

  function itemMenu(item) {
    return [
      item.kind === "FOLDER"
        ? { label: "Open", icon: P.open, run: () => openFolder(item) }
        : { label: "Download", icon: P.download, run: () => download(item) },
      "-",
      { label: "Delete forever", icon: P.trash, danger: true, run: () => remove(item) },
    ];
  }

  const newMenu = () => [
    { label: "New folder", icon: P.newFolder, run: createFolder },
    "-",
    { label: "File upload", icon: P.upload, run: () => el.fileInput.click() },
  ];

  el.menu.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-idx]");
    if (!btn) return;
    const entry = el.menu._entries[+btn.dataset.idx];
    hideMenu();
    entry.run();
  });

  /* ---------------- dialog ---------------- */
  function dialog({ title, text = "", input = null, ok = "OK", danger = false }) {
    return new Promise((resolve) => {
      el.modalTitle.textContent = title;
      el.modalText.textContent = text;
      el.modalOk.textContent = ok;
      el.modalOk.className = `text-btn ${danger ? "danger" : "primary"}`;
      el.modalInput.hidden = input == null;
      el.modalInput.value = input ?? "";
      el.modal.hidden = false;
      setTimeout(() => (input != null ? (el.modalInput.focus(), el.modalInput.select()) : el.modalOk.focus()));

      const close = (value) => {
        el.modal.hidden = true;
        el.modalForm.onsubmit = el.modalCancel.onclick = el.modal.onmousedown = null;
        document.removeEventListener("keydown", onKey);
        resolve(value);
      };
      const onKey = (e) => { if (e.key === "Escape") close(null); };
      document.addEventListener("keydown", onKey);
      el.modalForm.onsubmit = (e) => {
        e.preventDefault();
        if (input != null && !el.modalInput.value.trim()) return el.modalInput.focus();
        close(input != null ? el.modalInput.value : true);
      };
      el.modalCancel.onclick = () => close(null);
      el.modal.onmousedown = (e) => { if (e.target === el.modal) close(null); };
    });
  }

  /* ---------------- events ---------------- */
  const itemById = (id) => state.items.find((i) => i.id === id);

  function select(id) {
    state.selected = id;
    document.querySelectorAll("[data-id]").forEach((n) => n.classList.toggle("selected", n.dataset.id === id));
  }

  el.items.addEventListener("click", (e) => {
    const more = e.target.closest("[data-more]");
    if (more) {
      e.stopPropagation();
      const item = itemById(more.dataset.more);
      select(item.id);
      const r = more.getBoundingClientRect();
      showMenu(r.left - 180, r.bottom, itemMenu(item));
      return;
    }
    const node = e.target.closest("[data-id]");
    select(node ? node.dataset.id : null);
  });

  el.items.addEventListener("dblclick", (e) => {
    const node = e.target.closest("[data-id]");
    if (!node || e.target.closest("[data-more]")) return;
    const item = itemById(node.dataset.id);
    item.kind === "FOLDER" ? openFolder(item) : download(item);
  });

  el.content.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    const node = e.target.closest("[data-id]");
    if (node) {
      const item = itemById(node.dataset.id);
      select(item.id);
      showMenu(e.clientX, e.clientY, itemMenu(item));
    } else {
      select(null);
      showMenu(e.clientX, e.clientY, newMenu());
    }
  });

  el.crumbs.addEventListener("click", (e) => {
    const c = e.target.closest("[data-crumb]");
    if (c) goTo(+c.dataset.crumb);
  });

  $("new-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    const r = e.currentTarget.getBoundingClientRect();
    showMenu(r.left, r.top, newMenu());
  });
  $("nav-home").addEventListener("click", (e) => { e.preventDefault(); goTo(0); });
  $("brand-home").addEventListener("click", (e) => { e.preventDefault(); goTo(0); });
  $("refresh").addEventListener("click", load);
  $("view-list").addEventListener("click", () => setView("list"));
  $("view-grid").addEventListener("click", () => setView("grid"));
  $("uploads-close").addEventListener("click", () => {
    el.uploads.hidden = true;
    el.uploadsList.querySelectorAll("li").forEach((li) => { if (!li.querySelector(".progress")) li.remove(); });
  });

  function setView(v) {
    state.view = v;
    localStorage.setItem("drive.view", v);
    render();
  }

  el.search.addEventListener("input", () => { state.query = el.search.value; render(); });

  el.fileInput.addEventListener("change", () => {
    if (el.fileInput.files.length) uploadFiles(el.fileInput.files);
    el.fileInput.value = "";
  });

  document.addEventListener("click", (e) => { if (!el.menu.contains(e.target)) hideMenu(); });
  document.addEventListener("scroll", hideMenu, true);
  window.addEventListener("resize", hideMenu);

  document.addEventListener("keydown", (e) => {
    if (!el.modal.hidden) return;
    if (e.key === "Escape") { hideMenu(); select(null); }
    const typing = ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName);
    if (typing || !state.selected) return;
    const item = itemById(state.selected);
    if (!item) return;
    if (e.key === "Delete") remove(item);
    if (e.key === "Enter") item.kind === "FOLDER" ? openFolder(item) : download(item);
  });

  // drag & drop upload
  let dragDepth = 0;
  const hasFiles = (e) => [...(e.dataTransfer?.types || [])].includes("Files");
  el.content.addEventListener("dragenter", (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    dragDepth++;
    el.drop.classList.add("show");
  });
  el.content.addEventListener("dragover", (e) => { if (hasFiles(e)) e.preventDefault(); });
  el.content.addEventListener("dragleave", () => {
    if (--dragDepth <= 0) { dragDepth = 0; el.drop.classList.remove("show"); }
  });
  el.content.addEventListener("drop", (e) => {
    e.preventDefault();
    dragDepth = 0;
    el.drop.classList.remove("show");
    if (e.dataTransfer.files.length) uploadFiles(e.dataTransfer.files);
  });

  // browser back/forward
  window.addEventListener("popstate", (e) => {
    state.path = e.state?.path || [ROOT];
    state.query = el.search.value = "";
    load();
  });

  history.replaceState({ path: state.path }, "", location.pathname + location.search);
  load();
})();
