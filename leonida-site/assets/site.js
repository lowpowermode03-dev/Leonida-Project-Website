(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
  const search = document.querySelector("[data-doc-search]");
  const results = document.querySelector("[data-search-results]");
  if (search && results) {
    const entries = [...document.querySelectorAll("[data-searchable]")];
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      let count = 0;
      entries.forEach(entry => {
        const match = !q || entry.textContent.toLowerCase().includes(q);
        entry.hidden = !match;
        if (match) count++;
      });
      results.textContent = q ? `${count} matching section${count === 1 ? "" : "s"}` : "Search this document";
    });
  }
})();