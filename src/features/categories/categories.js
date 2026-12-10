import { renderNavbar } from "../../components/navbar.js";
import { renderFooter } from "../../components/footer.js";
import { renderPageFrame } from "../../components/pageFrame.js";
import { renderCategoryCard } from "../../components/categoryCard.js";
import { categories } from "../../data/categories.js";

/** Halaman kategori tersendiri — delapan rak sortir DEARLY. */
export function renderCategoriesPage() {
  return /* html */ `
    <div class="page page--categories">
      ${renderPageFrame()}
      <a class="skip-link" href="#categories-content">Lewati ke konten utama</a>
      ${renderNavbar()}

      <main id="categories-content">
        <section class="section section--categories page-section" id="categories" aria-labelledby="categories-heading">
          <div class="container">
            <a class="back-link" href="/"><i data-lucide="arrow-left" aria-hidden="true"></i> Kembali ke beranda</a>
            <h1 id="categories-heading">Ada kartu untuk setiap momen.</h1>
            <p class="section-heading__description">Pilih rak yang paling dekat dengan harimu. Setiap momen membuka dua desain yang bisa kamu isi sendiri.</p>
            <div class="category-list">
              ${categories.map(renderCategoryCard).join("")}
            </div>
            <p class="section__footnote">Semua kartu di halaman ini adalah contoh yang dibuat di browser, bukan pesanan atau produk yang dijual.</p>
          </div>
        </section>
      </main>

      ${renderFooter()}
    </div>
  `;
}
