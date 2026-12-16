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

  // 3. Keyboard-accessible form validation on about.html
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    const nameInput = document.getElementById("sender-name");
    const emailInput = document.getElementById("sender-email");
    const messageInput = document.getElementById("sender-message");
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const formStatus = document.getElementById("form-status");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const setFieldError = (input, errorEl, message) => {
      if (!input || !errorEl) return;
      const hasError = Boolean(message);
      errorEl.textContent = message;
      input.setAttribute("aria-invalid", String(hasError));
    };

    const validateFields = () => {
      let firstInvalidInput = null;
      let errorCount = 0;

      const nameVal = nameInput ? nameInput.value.trim() : "";
      if (!nameVal) {
        setFieldError(nameInput, nameError, "Please enter your name.");
        if (!firstInvalidInput) firstInvalidInput = nameInput;
        errorCount += 1;
      } else {
        setFieldError(nameInput, nameError, "");
      }

      const emailVal = emailInput ? emailInput.value.trim() : "";
      if (!emailVal) {
        setFieldError(emailInput, emailError, "Please enter an email address.");
        if (!firstInvalidInput) firstInvalidInput = emailInput;
        errorCount += 1;
      } else if (!emailPattern.test(emailVal)) {
        setFieldError(emailInput, emailError, "Please enter a valid email address (such as name@example.com).");
        if (!firstInvalidInput) firstInvalidInput = emailInput;
        errorCount += 1;
      } else {
        setFieldError(emailInput, emailError, "");
      }

      const messageVal = messageInput ? messageInput.value.trim() : "";
      if (!messageVal || messageVal.length < 10) {
        setFieldError(messageInput, messageError, "Please enter a message of at least 10 characters.");
        if (!firstInvalidInput) firstInvalidInput = messageInput;
        errorCount += 1;
      } else {
        setFieldError(messageInput, messageError, "");
      }

      return { firstInvalidInput, errorCount };
    };

    [
      { input: nameInput, errorEl: nameError },
      { input: emailInput, errorEl: emailError },
      { input: messageInput, errorEl: messageError }
    ].forEach(({ input, errorEl }) => {
      if (!input || !errorEl) return;
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          validateFields();
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const { firstInvalidInput, errorCount } = validateFields();

      if (errorCount > 0) {
        if (formStatus) {
          formStatus.textContent =
            errorCount === 1
              ? "Please fix 1 field before sending your dispatch."
              : `Please fix ${errorCount} fields before sending your dispatch.`;
        }
        if (firstInvalidInput) {
          firstInvalidInput.focus();
        }
        return;
      }

      const senderLabel = nameInput ? nameInput.value.trim() : "Adventurer";
      if (formStatus) {
        formStatus.textContent = `Dispatch ready, ${senderLabel}! Your message passed validation and has been logged for review.`;
      }
      contactForm.reset();
      [nameInput, emailInput, messageInput].forEach((field) => {
        if (field) field.removeAttribute("aria-invalid");
      });
    });
  }
});
