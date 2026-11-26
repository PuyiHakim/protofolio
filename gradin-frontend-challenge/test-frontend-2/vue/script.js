const { createApp } = Vue;

createApp({
  data() {
    return {
      isOpen: false,
      email: "",
      password: "",
      previouslyFocusedElement: null,
    };
  },

  methods: {
    openModal() {
      if (this.isOpen) return;

      this.previouslyFocusedElement = document.activeElement;
      this.email = "";
      this.password = "";
      this.isOpen = true;
      document.body.classList.add("modal-open");

      this.$nextTick(() => this.$refs.emailInput?.focus());
    },

    closeModal() {
      if (!this.isOpen) return;

      this.isOpen = false;
      document.body.classList.remove("modal-open");
      this.previouslyFocusedElement?.focus();
    },

    trapFocus(event) {
      const focusableElements = event.currentTarget.querySelectorAll(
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
    },

    submitLogin() {
      // Exercise ini hanya membuat modal; belum ada layanan autentikasi.
    },
  },
}).mount("#app");
