/**
 * Bingkai editorial mengelilingi seluruh halaman.
 * Dekoratif, tidak menangkap klik, dan margin-nya menyesuaikan di mobile.
 */
export function renderPageFrame() {
  return /* html */ `
    <div class="site-frame" aria-hidden="true">
      <span class="site-frame__corner site-frame__corner--tl"></span>
      <span class="site-frame__corner site-frame__corner--tr"></span>
      <span class="site-frame__corner site-frame__corner--bl"></span>
      <span class="site-frame__corner site-frame__corner--br"></span>
    </div>
  `;
}
