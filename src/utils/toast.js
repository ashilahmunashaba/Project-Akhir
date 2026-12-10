/**
 * Notifikasi kecil di bagian bawah layar.
 * Dipakai untuk memberi umpan balik nyata pada aksi editor dan berbagi.
 */

let toastRoot = null;

function getRoot() {
  if (!toastRoot) {
    toastRoot = document.createElement("div");
    toastRoot.className = "toast-root";
    toastRoot.setAttribute("role", "status");
    toastRoot.setAttribute("aria-live", "polite");
    document.body.append(toastRoot);
  }
  return toastRoot;
}

export function showToast(message) {
  const root = getRoot();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  root.append(toast);

  requestAnimationFrame(() => toast.classList.add("is-visible"));

  window.setTimeout(() => {
    toast.classList.remove("is-visible");
    window.setTimeout(() => toast.remove(), 300);
  }, 3200);
}
