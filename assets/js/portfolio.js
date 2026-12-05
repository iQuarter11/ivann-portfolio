/* Renders project cards and case-study pages from data/projects.js.
   No build step and no dependencies. All text is inserted as text, never HTML. */
(function () {
  "use strict";
  var data = window.PORTFOLIO;
  if (!data) return;

  var body = document.body;
  var ROOT = body.getAttribute("data-root") || "./";
  var cats = {};
  data.categories.forEach(function (c) { cats[c.id] = c.label; });

  function url(path) {
    if (!path || /^(https?:|mailto:|#)/.test(path)) return path;
    return ROOT + path;
  }
  function pageUrl(p) { return url(p.page || "projects/?p=" + encodeURIComponent(p.slug)); }

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else n.setAttribute(k, v === true ? "" : v);
    });
    (children || []).forEach(function (c) {
      if (c === null || c === undefined) return;
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }

  /* ------------------------------------------------------------ cards */
  function videoBadge(p) {
    if (p.video && p.video.id) {
      return el("span", { class: "badge badge-video" }, [
        el("span", { class: "play", "aria-hidden": "true" }),
        "Video walkthrough" + (p.video.duration ? " · " + p.video.duration : "")
      ]);
    }
    return el("span", { class: "badge badge-soon", text: p.inProgress ? "In progress · video soon" : "Written case study" });
  }

  function card(p) {
    var media;
    if (p.thumbnail) {
      media = el("div", { class: "card-media" + (p.thumbnailFit === "contain" ? " is-contain" : "") }, [
        el("img", { src: url(p.thumbnail), alt: p.thumbnailAlt || "", loading: "lazy", decoding: "async", width: "1280", height: "720" })
      ]);
    } else {
      media = el("div", { class: "card-media is-placeholder", "aria-hidden": "true" }, [
        el("span", { text: p.title })
      ]);
    }
    media.appendChild(videoBadge(p));

    var chips = el("ul", { class: "chips", "aria-label": "Disciplines and tools" },
      p.disciplines.concat(p.tools || []).slice(0, 5).map(function (s) { return el("li", { text: s }); }));

    return el("article", { class: "pcard" + (p.lead ? " has-lead" : ""), "data-category": p.category }, [
      el("a", { class: "pcard-link", href: pageUrl(p) }, [
        media,
        el("div", { class: "pcard-copy" }, [
          el("p", { class: "pcard-org", text: p.organization }),
          el("h3", { text: p.title }),
          el("p", { class: "pcard-summary", text: p.summary }),
          chips
        ])
      ])
    ]);
  }

  function renderLibrary(root) {
    var list = data.projects.filter(function (p) { return !p.archive; });
    // featured first, otherwise keep data order
    list = list.filter(function (p) { return p.featured; }).concat(list.filter(function (p) { return !p.featured; }));

    var filters = el("div", { class: "filters", role: "group", "aria-label": "Filter projects by discipline" });
    var grid = el("div", { class: "pgrid" });
    var status = el("p", { class: "visually-hidden", "aria-live": "polite" });
    var opts = [{ id: "all", label: "All projects" }].concat(data.categories);

    function apply(id) {
      var shown = 0;
      Array.prototype.forEach.call(grid.children, function (c) {
        var on = id === "all" || c.getAttribute("data-category") === id;
        c.hidden = !on;
        if (on) shown++;
      });
      Array.prototype.forEach.call(filters.children, function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === id));
      });
      grid.classList.toggle("is-all", id === "all");
      status.textContent = shown + " project" + (shown === 1 ? "" : "s") + " shown";
    }

    opts.forEach(function (o) {
      var count = o.id === "all" ? list.length : list.filter(function (p) { return p.category === o.id; }).length;
      var b = el("button", { type: "button", class: "filter", "data-filter": o.id, "aria-pressed": "false" }, [
        o.label, el("span", { class: "count", text: String(count) })
      ]);
      b.addEventListener("click", function () {
        apply(o.id);
        try { history.replaceState(null, "", o.id === "all" ? location.pathname + "#projects" : "#projects/" + o.id); } catch (e) {}
      });
      filters.appendChild(b);
    });
    list.forEach(function (p) { grid.appendChild(card(p)); });

    root.appendChild(filters);
    root.appendChild(grid);
    root.appendChild(status);

    var m = location.hash.match(/^#projects\/(\w+)/);
    apply(m && cats[m[1]] ? m[1] : "all");
    if (m) { var sec = document.getElementById("projects"); if (sec) sec.scrollIntoView(); }

    var archive = data.projects.filter(function (p) { return p.archive; });
    var archiveRoot = document.getElementById("more-coursework");
    if (archiveRoot && archive.length) {
      archive.forEach(function (p, i) {
        archiveRoot.appendChild(el("a", { class: "school-row", href: pageUrl(p) }, [
          el("span", { class: "school-number", text: String(i + 1).padStart(2, "0") }),
          el("div", { class: "school-row-content" }, [
            el("span", { class: "tag", text: p.disciplines.join(" · ") }),
            el("h3", { text: p.title }),
            el("p", { text: p.summary })
          ]),
          el("span", { class: "school-course", text: p.organization.split(" · ")[0] }),
          el("span", { class: "school-arrow", "aria-hidden": "true", text: "↗" })
        ]));
      });
    }
  }

  /* ------------------------------------------------------------ video */
  function videoEmbed(p) {
    if (!p.video || !p.video.id) {
      return el("div", { class: "player player-empty" }, [
        el("p", { text: p.inProgress ? "Video walkthrough coming soon." : "No video walkthrough for this project yet." })
      ]);
    }
    var src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(p.video.id) + "?rel=0&modestbranding=1&playsinline=1";
    return el("div", { class: "player" }, [
      el("iframe", {
        src: src,
        title: p.title + ": video walkthrough",
        loading: "lazy",
        allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
        allowfullscreen: true,
        referrerpolicy: "strict-origin-when-cross-origin"
      })
    ]);
  }

  /* ------------------------------------------------------------ figures + lightbox */
  var dialog, dialogImg, dialogCap;
  function ensureDialog() {
    if (dialog) return;
    dialogImg = el("img", { alt: "" });
    dialogCap = el("p", { class: "lightbox-caption" });
    var close = el("button", { type: "button", class: "lightbox-close", "aria-label": "Close enlarged figure", text: "×" });
    dialog = el("dialog", { class: "lightbox", "aria-label": "Enlarged figure" }, [close, dialogImg, dialogCap]);
    close.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    document.body.appendChild(dialog);
  }
  function openFigure(f) {
    ensureDialog();
    dialogImg.src = url(f.src);
    dialogImg.alt = f.alt || "";
    dialogCap.textContent = f.caption + (f.credit ? " (" + f.credit + ")" : "");
    if (dialog.showModal) dialog.showModal(); else window.open(url(f.src), "_blank");
  }

  function figure(f) {
    var btn = el("button", { type: "button", class: "figure-zoom", "aria-label": "Enlarge figure: " + (f.alt || f.caption) }, [
      el("img", { src: url(f.src), alt: f.alt || "", loading: "lazy", decoding: "async" }),
      el("span", { class: "zoom-hint", "aria-hidden": "true", text: "Enlarge" })
    ]);
    btn.addEventListener("click", function () { openFigure(f); });
    return el("figure", { class: "cs-figure" + (f.wide ? " is-wide" : "") }, [
      btn,
      el("figcaption", {}, [f.caption, f.credit ? el("span", { class: "credit", text: f.credit }) : null])
    ]);
  }

  function block(b) {
    if (typeof b === "string") return el("p", { text: b });
    if (b.figure) return figure(b.figure);
    if (b.list) return el("ul", { class: "cs-list" }, b.list.map(function (t) { return el("li", { text: t }); }));
    return null;
  }

  /* ------------------------------------------------------------ case study */
  function metaRow(label, value) {
    if (!value || (Array.isArray(value) && !value.length)) return null;
    return el("div", {}, [el("dt", { text: label }), el("dd", { text: Array.isArray(value) ? value.join(" · ") : value })]);
  }

  function renderProject(root, slug) {
    var p = data.projects.filter(function (x) { return x.slug === slug; })[0];
    if (!p) {
      root.appendChild(el("section", { class: "cs-hero" }, [
        el("h1", { text: "Project not found" }),
        el("p", {}, [el("a", { href: url("#projects"), text: "← Back to all projects" })])
      ]));
      return;
    }
    document.title = p.title + " | Ian Vann";
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", p.summary);

    var hero = el("section", { class: "cs-hero" }, [
      el("a", { class: "cs-back", href: url(p.archive ? "#coursework" : "#projects"), text: "← All projects" }),
      el("p", { class: "eyebrow", text: (cats[p.category] || "") + (p.inProgress ? " · In progress" : "") }),
      el("h1", { text: p.title }),
      el("p", { class: "cs-overview", text: p.overview }),
      el("dl", { class: "cs-meta" }, [
        metaRow("Organization", p.organization),
        metaRow("Timeline", p.timeline),
        metaRow("Role", p.role),
        metaRow("Disciplines", p.disciplines),
        metaRow("Tools", p.tools)
      ])
    ]);
    root.appendChild(hero);
    if (!p.archive || (p.video && p.video.id)) root.appendChild(videoEmbed(p));

    var article = el("div", { class: "cs-body" });
    var toc = el("nav", { class: "cs-toc", "aria-label": "On this page" }, [el("p", { class: "eyebrow", text: "On this page" })]);
    var tocList = el("ol");
    toc.appendChild(tocList);

    p.sections.forEach(function (s, i) {
      var id = "s-" + s.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      tocList.appendChild(el("li", {}, [el("a", { href: "#" + id, text: s.heading })]));
      var sec = el("section", { class: "cs-section", id: id, "aria-labelledby": id + "-h" }, [
        el("h2", { id: id + "-h" }, [el("span", { class: "cs-num", "aria-hidden": "true", text: String(i + 1).padStart(2, "0") }), s.heading])
      ]);
      s.blocks.forEach(function (b) { var n = block(b); if (n) sec.appendChild(n); });
      article.appendChild(sec);
    });

    if (p.skills && p.skills.length) {
      tocList.appendChild(el("li", {}, [el("a", { href: "#s-skills", text: "Skills" })]));
      article.appendChild(el("section", { class: "cs-section", id: "s-skills" }, [
        el("h2", {}, [el("span", { class: "cs-num", "aria-hidden": "true", text: "—" }), "Skills demonstrated"]),
        el("ul", { class: "chips chips-lg" }, p.skills.map(function (s) { return el("li", { text: s }); }))
      ]));
    }
    if ((p.links && p.links.length) || p.note) {
      tocList.appendChild(el("li", {}, [el("a", { href: "#s-resources", text: "Resources" })]));
      article.appendChild(el("section", { class: "cs-section", id: "s-resources" }, [
        el("h2", {}, [el("span", { class: "cs-num", "aria-hidden": "true", text: "—" }), "Related resources"]),
        p.links && p.links.length ? el("ul", { class: "cs-links" }, p.links.map(function (l) {
          var ext = /^https?:/.test(l.href);
          return el("li", {}, [el("a", { href: url(l.href), rel: ext ? "noopener" : null, text: l.label + " ↗" })]);
        })) : null,
        p.note ? el("p", { class: "note", text: p.note }) : null
      ]));
    }

    root.appendChild(el("div", { class: "cs-layout" }, [toc, article]));

    // previous / next among the main library
    var lib = data.projects.filter(function (x) { return !x.archive; });
    var i = lib.indexOf(p);
    if (i !== -1 && lib.length > 1) {
      var prev = lib[(i - 1 + lib.length) % lib.length], next = lib[(i + 1) % lib.length];
      root.appendChild(el("nav", { class: "cs-pager", "aria-label": "More projects" }, [
        el("a", { href: pageUrl(prev), rel: "prev" }, [el("span", { text: "← Previous" }), el("strong", { text: prev.title })]),
        el("a", { href: pageUrl(next), rel: "next" }, [el("span", { text: "Next →" }), el("strong", { text: next.title })])
      ]));
    }
  }

  /* ------------------------------------------------------------ nav: highlight current section */
  function trackSections() {
    var links = {};
    Array.prototype.forEach.call(document.querySelectorAll('.navlinks a[href*="#"]'), function (a) {
      links[a.getAttribute("href").split("#")[1]] = a;
    });
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting || !links[e.target.id]) return;
        Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
        links[e.target.id].setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var t = document.getElementById(id); if (t) io.observe(t); });
  }

  /* ------------------------------------------------------------ boot */
  if (document.getElementById("intro")) trackSections();
  var lib = document.getElementById("project-library");
  if (lib) renderLibrary(lib);
  var cs = document.getElementById("case-study");
  if (cs) {
    var slug = body.getAttribute("data-project") || new URLSearchParams(location.search).get("p");
    renderProject(cs, slug);
  }
})();
