document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");
  const status = document.getElementById("filter-status");

  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      let visibleCount = 0;

      buttons.forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });

      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      if (status) {
        const label = btn.textContent.trim();
        status.textContent =
          filter === "all"
            ? `Showing all ${visibleCount} projects.`
            : `Showing ${visibleCount} ${label} project(s).`;
      }
    });
  });
});
