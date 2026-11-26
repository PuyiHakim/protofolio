const loginModal = document.querySelector("#login-modal");
const loginDialog = loginModal.querySelector(".modal-box");
const loginForm = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const openLoginButton = document.querySelector("#open-login");
const closeLoginButton = document.querySelector("#close-login");
const cancelLoginButton = document.querySelector("#cancel-login");

let modalIsOpen = false;
let previouslyFocusedElement = null;

function openModal() {
  if (modalIsOpen) return;

  previouslyFocusedElement = document.activeElement;
  loginForm.reset();
  loginModal.setAttribute("aria-hidden", "false");
  loginModal.classList.add("is-open");
  document.body.classList.add("modal-open");
  modalIsOpen = true;

  window.requestAnimationFrame(() => {
    if (modalIsOpen) emailInput.focus();
  });
}

function closeModal() {
  if (!modalIsOpen) return;

  modalIsOpen = false;
  loginModal.classList.remove("is-open");
  loginModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (previouslyFocusedElement instanceof HTMLElement) {
    previouslyFocusedElement.focus();
  }
}

openLoginButton.addEventListener("click", openModal);
closeLoginButton.addEventListener("click", closeModal);
cancelLoginButton.addEventListener("click", closeModal);

loginModal.addEventListener("click", (event) => {
  if (event.target === loginModal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (!modalIsOpen) return;

  if (event.key === "Escape") {
    closeModal();
    return;
  }

  if (event.key !== "Tab") return;

  const focusableElements = loginDialog.querySelectorAll(
    'button:not([disabled]), input:not([disabled])'
  );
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

loginForm.addEventListener("submit", (event) => {
  // This exercise only implements the modal; there is no authentication API.
  event.preventDefault();
});
