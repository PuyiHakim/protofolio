const { useEffect, useRef, useState } = React;

function LoginApp() {
  const [isOpen, setIsOpen] = useState(false);
  const emailInput = useRef(null);
  const loginForm = useRef(null);
  const previouslyFocusedElement = useRef(null);

  useEffect(() => {
    if (isOpen && emailInput.current) {
      emailInput.current.focus();
    }
  }, [isOpen]);

  function openModal() {
    if (isOpen) return;

    previouslyFocusedElement.current = document.activeElement;
    if (loginForm.current) loginForm.current.reset();
    setIsOpen(true);
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    if (!isOpen) return;

    setIsOpen(false);
    document.body.classList.remove("modal-open");
    if (previouslyFocusedElement.current) {
      previouslyFocusedElement.current.focus();
    }
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key !== "Tab") return;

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
  }

  function handleSubmit(event) {
    // Exercise ini hanya membuat modal; belum ada layanan autentikasi.
    event.preventDefault();
  }

  return (
    <>
      <nav aria-label="Navigasi utama">
        <div className="container">
          <button
            className="nav-login"
            id="open-login"
            type="button"
            aria-haspopup="dialog"
            aria-controls="login-modal"
            onClick={openModal}
          >
            Login
          </button>
        </div>
      </nav>

      <main className="container page-content">
        <h1>Selamat datang</h1>
        <p>Klik Login untuk membuka form.</p>
      </main>

      <div
        className={`modal${isOpen ? " is-open" : ""}`}
        id="login-modal"
        aria-hidden={!isOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeModal();
        }}
        onKeyDown={handleKeyDown}
      >
        <section
          className="modal-box"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-title"
          tabIndex="-1"
        >
          <div className="modal-header">
            <h2 id="login-title">Masuk</h2>
            <button
              className="modal-close"
              id="close-login"
              type="button"
              aria-label="Tutup modal"
              onClick={closeModal}
            >
              &times;
            </button>
          </div>

          <form id="login-form" ref={loginForm} onSubmit={handleSubmit}>
            <div className="form-control">
              <label htmlFor="email">Email</label>
              <input
                ref={emailInput}
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder="john@example.com"
                autoComplete="email"
              />
            </div>
            <div className="form-control">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-input"
                autoComplete="current-password"
              />
            </div>
            <div className="form-actions">
              <button className="btn" id="cancel-login" type="button" onClick={closeModal}>
                Batal
              </button>
              <button className="btn btn-primary" type="submit">
                Masuk
              </button>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<LoginApp />);
