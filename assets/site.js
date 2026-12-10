const languageSelect = document.getElementById("site-language");
const languageKey = "sunset-shimmer.language";

try {
  const savedLanguage = localStorage.getItem(languageKey);
  if (savedLanguage === "en" || savedLanguage === "ko") {
    languageSelect.value = savedLanguage;
  }
} catch {
  // The default language is available when storage is restricted.
}

document.documentElement.lang = languageSelect.value;
languageSelect.closest(".language-picker").hidden = false;
languageSelect.addEventListener("change", () => {
  document.documentElement.lang = languageSelect.value;
  try {
    localStorage.setItem(languageKey, languageSelect.value);
  } catch {
    // The selected language still applies to this page.
  }
});

async function loadAboutText(introduction) {
  try {
    const response = await fetch(introduction.dataset.aboutSource, { cache: "no-cache" });
    if (response.ok) introduction.textContent = (await response.text()).trim();
  } catch {
    // Keep the text included in the built page when the file is unavailable.
  }
}

if (location.protocol !== "file:") {
  document.querySelectorAll("[data-about-source]").forEach(loadAboutText);
}

const sectionLinks = [...document.querySelectorAll(".contents [data-section]")];
const sections = sectionLinks.map(link => document.getElementById(link.dataset.section)).filter(Boolean);

if (sections.length) {
  let selectedAnchor = null;
  let current = null;

  function highlight(section) {
    if (section === current) return;
    current = section;
    for (const link of sectionLinks) {
      if (link.dataset.section === section.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  function followScroll() {
    if (selectedAnchor) return;
    const readingLine = Math.min(window.innerHeight * 0.3, 220);
    const atEnd = window.scrollY > 0 &&
      Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1;
    const aboveLine = sections.filter(section => section.getBoundingClientRect().top <= readingLine);
    highlight(atEnd ? sections[sections.length - 1] : aboveLine.pop() || sections[0]);
  }

  function followHash() {
    selectedAnchor = sections.find(section => "#" + section.id === window.location.hash);
    if (selectedAnchor) highlight(selectedAnchor);
    else followScroll();
  }

  // The final sections can share a scroll position on a tall screen.
  for (const link of sectionLinks) {
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      selectedAnchor = document.getElementById(link.dataset.section);
      highlight(selectedAnchor);
    });
  }
  const releaseAnchor = () => { selectedAnchor = null; };
  window.addEventListener("wheel", releaseAnchor, { passive: true });
  window.addEventListener("touchmove", releaseAnchor, { passive: true });
  window.addEventListener("keydown", event => {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) releaseAnchor();
  });
  window.addEventListener("scroll", followScroll, { passive: true });
  window.addEventListener("resize", followScroll);
  window.addEventListener("hashchange", followHash);
  window.addEventListener("pageshow", followHash);
  followHash();
}
