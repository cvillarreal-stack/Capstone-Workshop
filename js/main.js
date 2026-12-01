document.addEventListener("DOMContentLoaded", () => {
  // 1. Category filter on projects.html
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");
  const status = document.getElementById("filter-status");

  if (buttons.length && cards.length) {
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
  }

  // 2. Mood / Vibe switcher on index.html
  const vibeBtn = document.getElementById("vibe-toggle");
  const vibeStatus = document.getElementById("vibe-status");

  if (vibeBtn) {
    const vibes = [
      {
        key: "sunny",
        buttonText: "Switch Vibe: Sunny Draft",
        statusText: "Current vibe: Sunny Draft — warm cream and coral energy."
      },
      {
        key: "workshop",
        buttonText: "Switch Vibe: Workshop Mode",
        statusText: "Current vibe: Workshop Mode — crisp blueprint blue for peer review."
      },
      {
        key: "campfire",
        buttonText: "Switch Vibe: Campfire Glow",
        statusText: "Current vibe: Campfire Glow — cozy amber and burnt orange."
      }
    ];

    let vibeIndex = 0;
    document.body.dataset.vibe = vibes[0].key;

    vibeBtn.addEventListener("click", () => {
      vibeIndex = (vibeIndex + 1) % vibes.length;
      const current = vibes[vibeIndex];

      document.body.dataset.vibe = current.key;
      vibeBtn.textContent = current.buttonText;

      if (vibeStatus) {
        vibeStatus.textContent = current.statusText;
      }
    });
  }
});
