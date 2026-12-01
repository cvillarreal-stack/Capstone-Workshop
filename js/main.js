document.addEventListener("DOMContentLoaded", () => {
  // 1. Quest discipline filter on projects.html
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
              ? `Showing all ${visibleCount} quests.`
              : `Showing ${visibleCount} in ${label}.`;
        }
      });
    });
  }

  // 2. Realm atmosphere switcher on index.html
  const vibeBtn = document.getElementById("vibe-toggle");
  const vibeStatus = document.getElementById("vibe-status");

  if (vibeBtn) {
    const vibes = [
      {
        key: "tavern",
        buttonText: "Atmosphere: Hearth & Parchment",
        statusText: "Current atmosphere: Hearth and Parchment — warm candlelight and aged vellum."
      },
      {
        key: "arcane",
        buttonText: "Atmosphere: Astral Sanctum",
        statusText: "Current atmosphere: Astral Sanctum — indigo spellbook tones for peer review."
      },
      {
        key: "emerald",
        buttonText: "Atmosphere: Sylvan Grove",
        statusText: "Current atmosphere: Sylvan Grove — ranger moss and forest calm."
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
