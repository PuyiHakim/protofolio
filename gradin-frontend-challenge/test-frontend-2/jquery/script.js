$(function () {
  const $modal = $("#login-modal");
  const $dialog = $modal.find(".modal-box");
  const $form = $("#login-form");
  const $email = $("#email");
  const animationDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? 0
    : 180;

  let previouslyFocusedElement = null;

  function openModal() {
    if ($modal.hasClass("is-open")) return;

    previouslyFocusedElement = document.activeElement;
    $form[0].reset();
    $("body").addClass("modal-open");
    $modal
      .stop(true, true)
      .css({ opacity: 0, visibility: "visible" })
      .attr("aria-hidden", "false")
      .addClass("is-open")
      .animate({ opacity: 1 }, animationDuration, function () {
        $email.trigger("focus");
      });
  }

  function closeModal() {
    if (!$modal.hasClass("is-open")) return;

    $modal.removeClass("is-open").attr("aria-hidden", "true");
    $("body").removeClass("modal-open");

    if (previouslyFocusedElement instanceof HTMLElement) {
      previouslyFocusedElement.focus();
    }

    $modal.stop(true).animate({ opacity: 0 }, animationDuration, function () {
      $modal.css("visibility", "hidden");
    });
  }

  $("#open-login").on("click", openModal);
  $("#close-login, #cancel-login").on("click", closeModal);

  $modal.on("click", function (event) {
    if (event.target === this) closeModal();
  });

  $(document).on("keydown", function (event) {
    if (!$modal.hasClass("is-open")) return;

    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key !== "Tab") return;

    const focusableElements = $dialog
      .find('button:not([disabled]), input:not([disabled])')
      .toArray();
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  });

  $form.on("submit", function (event) {
    // Exercise ini hanya membuat modal; belum ada layanan autentikasi.
    event.preventDefault();
  });
});
