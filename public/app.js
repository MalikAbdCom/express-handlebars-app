const loader = document.querySelector("[data-page-loader]");
const loaderText = loader?.querySelector(".page-loader__text");

function showLoader(message) {
  if (!loader) {
    return;
  }

  document.body.classList.add("is-loading");
  loader.classList.add("is-visible");
  loader.setAttribute("aria-hidden", "false");

  if (loaderText && message) {
    loaderText.textContent = message;
  }
}

document.querySelectorAll("[data-loading-form]").forEach((form) => {
  form.addEventListener("submit", () => {
    const button = form.querySelector("[data-loading-button]");

    if (button) {
      button.disabled = true;
      button.textContent = "Loading...";
    }

    showLoader(form.dataset.loadingMessage || "Loading content...");
  });
});

document.querySelectorAll("[data-loading-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    showLoader(link.dataset.loadingMessage || "Loading content...");
  });
});
