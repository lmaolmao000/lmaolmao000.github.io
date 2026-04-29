function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1600);
}

document.addEventListener("click", async (event) => {
  const copyBtn = event.target.closest(".copy-btn");
  if (copyBtn) {
    const shell = copyBtn.closest(".code-shell");
    const code = shell?.querySelector("code");
    if (!code) return;

    const text = code.innerText.replace(/^\$\s?/gm, "");
    try {
      await navigator.clipboard.writeText(text);
      showToast("Command copied");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
      showToast("Command copied");
    }
  }

  const toggle = event.target.closest(".nav-toggle");
  if (toggle) {
    const nav = document.querySelector(".nav");
    nav?.classList.toggle("open");
  }
});

document.addEventListener("click", (event) => {
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav-toggle");
  if (!nav || !toggle) return;
  if (!nav.contains(event.target) && !toggle.contains(event.target)) {
    nav.classList.remove("open");
  }
});