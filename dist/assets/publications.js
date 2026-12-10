(() => {
  const list = document.querySelector("#paper-list");
  const status = document.querySelector("#publication-status");
  const template = document.querySelector("#paper-entry");
  const statusLabels = status.querySelectorAll("[lang]");
  const messages = {
    local: {
      en: "Publications are available on GitHub Pages or a local server.",
      ko: "논문 목록은 GitHub Pages 또는 로컬 서버에서 확인할 수 있습니다.",
    },
    loading: {
      en: "Loading publications…",
      ko: "논문 목록을 불러오는 중입니다.",
    },
    empty: {
      en: "No publications yet.",
      ko: "아직 등록된 논문이 없습니다.",
    },
    error: {
      en: "Could not load publications.",
      ko: "논문 목록을 불러오지 못했습니다.",
    },
  };

  function showStatus(kind) {
    status.hidden = !kind;
    if (!kind) return;
    for (const label of statusLabels) {
      label.textContent = messages[kind][label.lang];
    }
  }

  function formatAuthor(author) {
    if (author.literal) return author.literal;
    const name = [
      author.given,
      author["dropping-particle"],
      author["non-dropping-particle"],
      author.family,
    ].filter(Boolean).join(" ");
    return author.suffix ? `${name}, ${author.suffix}` : name;
  }

  function paperLink(paper, arxivId) {
    if (paper.URL) {
      try {
        const url = new URL(paper.URL);
        if (url.protocol === "https:" || url.protocol === "http:") return url.href;
      } catch {
        // BibTeX exports sometimes contain a placeholder in the URL field.
      }
    }

    const doi = paper.DOI?.trim().replace(/^(?:doi:\s*|https?:\/\/(?:dx\.)?doi\.org\/)/i, "");
    if (doi && /^10\.\d{4,9}\/\S+$/.test(doi)) {
      return "https://doi.org/" + doi.split("/").map(encodeURIComponent).join("/");
    }

    const arxivPattern = /^(?:\d{4}\.\d{4,5}|[a-z][a-z.-]*\/\d{7})(?:v\d+)?$/i;
    return arxivPattern.test(arxivId ?? "") ? "https://arxiv.org/abs/" + arxivId : "";
  }

  function publicationRow(paper, fields) {
    const row = template.content.cloneNode(true);
    const heading = row.querySelector(".paper-title");
    const archive = (fields.archiveprefix ?? fields.eprinttype)?.trim().toLowerCase();
    const arxivId = archive === "arxiv" ? fields.eprint?.trim() : undefined;
    const url = paperLink(paper, arxivId);

    if (url) {
      const link = document.createElement("a");
      link.href = url;
      link.textContent = paper.title;
      heading.append(link);
    } else {
      heading.textContent = paper.title;
    }

    const authors = (paper.author ?? []).map(formatAuthor).filter(Boolean);
    row.querySelector(".paper-authors").textContent = authors.join(", ") || "—";
    row.querySelector(".paper-venue").textContent = paper["container-title"] || (archive === "arxiv" ? "arXiv" : "—");
    return row;
  }

  async function loadPublications() {
    if (location.protocol === "file:") {
      showStatus("local");
      return;
    }

    showStatus("loading");

    try {
      const response = await fetch("./publications.bib", { cache: "no-cache" });
      if (!response.ok) throw new Error(`BibTeX request failed with HTTP ${response.status}`);
      const bibliography = (await response.text()).replace(/^[ \t]*%[^\r\n]*/gm, "");
      const rawEntries = SunsetBibtex.readEntries(bibliography);
      const fieldsByKey = new Map(rawEntries.map(entry => [entry.label, entry.properties]));
      const papers = SunsetBibtex.normalizeEntries(rawEntries).filter(paper => paper.title?.trim());
      const rows = papers.map(paper => publicationRow(paper, fieldsByKey.get(paper.id) ?? {}));

      list.replaceChildren(...rows);
      list.hidden = rows.length === 0;
      showStatus(rows.length ? null : "empty");
    } catch (error) {
      console.error("Could not load the publications bibliography", error);
      showStatus("error");
    }
  }

  loadPublications();
})();
