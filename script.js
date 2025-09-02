// script.js
// Basic interactivity for the blank HU‑style template.

document.addEventListener("DOMContentLoaded", () => {
  // Update year in footer
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }

  const overlay = document.getElementById("modal-overlay");

  /**
   * Opens a modal by id and toggles the overlay.
   * @param {string} modalId
   */
  function openModal(modalId) {
    const modal = document.getElementById(`modal-${modalId}`);
    if (!modal) return;
    modal.classList.add("show");
    overlay.classList.add("show");
  }

  /**
   * Closes all modals and hides the overlay.
   */
  function closeModals() {
    document.querySelectorAll(".modal.show").forEach((m) => m.classList.remove("show"));
    overlay.classList.remove("show");
  }

  // Join buttons
  [
    document.getElementById("join-btn"),
    document.getElementById("join-btn-2"),
    document.getElementById("join-btn-3"),
  ].forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", () => openModal("join"));
    }
  });

  // Video buttons
  const videoButtons = [
    document.getElementById("video-btn"),
    document.getElementById("video-btn-2"),
  ];
  videoButtons.forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", () => openModal("video"));
    }
  });

  // Download button
  const downloadBtn = document.getElementById("download-btn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => openModal("download"));
  }

  // Chat bubble
  const chatBubble = document.getElementById("chat-bubble");
  if (chatBubble) {
    chatBubble.addEventListener("click", () => openModal("chat"));
  }

  // Footer popup links (download/terms/privacy/about/contact)
  document.querySelectorAll("a.popup-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = link.getAttribute("data-popup");
      if (id) openModal(id);
    });
  });

  // Review cards
  document.querySelectorAll(".review-card").forEach((card, index) => {
    card.querySelector(".review-more")?.addEventListener("click", () => {
      openModal(`review-${index + 1}`);
    });
  });

  // Feature cards
  document.querySelectorAll(".feature-card").forEach((card, index) => {
    card.querySelector(".feature-more")?.addEventListener("click", () => {
      openModal(`feature-${index + 1}`);
    });
  });

  // Modal close buttons
  document.querySelectorAll(".modal-close").forEach((btn) => {
    btn.addEventListener("click", () => closeModals());
  });

  // Close modals when clicking outside (overlay)
  if (overlay) {
    overlay.addEventListener("click", () => closeModals());
  }

  // FAQ toggle
  document.querySelectorAll(".faq-item").forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (question && answer) {
      question.addEventListener("click", () => {
        const isOpen = answer.style.display === "block";
        answer.style.display = isOpen ? "none" : "block";
      });
    }
  });
});