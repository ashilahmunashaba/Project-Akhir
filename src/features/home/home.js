import { renderNavbar } from "../../components/navbar.js";
import { renderFooter } from "../../components/footer.js";
import { renderPageFrame } from "../../components/pageFrame.js";
import { butterflyGlyph } from "../../components/ornaments.js";
import { escapeHtml } from "../../utils/dom.js";
import { categories } from "../../data/categories.js";

/**
 * Beranda DEARLY — meja pengiriman.
 * Satu meja kerja: alamat kartu di depan, contoh kartu sudah tercapai di samping.
 */
export function renderHome() {
  return /* html */ `
    <div class="page page--home">
      ${renderPageFrame()}
      <a class="skip-link" href="#main-content">Lewati ke konten utama</a>
      ${renderNavbar()}

      <main id="main-content">
        <section class="hero" id="top">
          <div class="container hero__grid">
            <div class="hero__copy">
              <h1>Kartu kecil, <em>kenangan tetap.</em></h1>
              <p class="hero__lead">
                Tulis sesuatu yang kecil, lalu kirim sebagai kartu yang bisa dibuka penerima tanpa akun. Satu tautan, satu momen yang disimpan.
              </p>
              <div class="hero__actions">
                <a class="btn btn--primary" href="/categories">
                  Mulai Buat Kartu
                  <i data-lucide="arrow-up-right" class="icon-sm" aria-hidden="true"></i>
                </a>
                <a class="btn btn--secondary" href="/how-it-works">
                  Lihat Cara Kerja
                  <i data-lucide="arrow-right" class="icon-sm" aria-hidden="true"></i>
                </a>
              </div>
              <ul class="hero__meta">
                <li><i data-lucide="check" class="icon-sm" aria-hidden="true"></i> 8 momen · 16 desain</li>
                <li><i data-lucide="check" class="icon-sm" aria-hidden="true"></i> Tanpa akun, tanpa backend</li>
                <li>The Beauty of Little Things.</li>
              </ul>
            </div>

            <div class="hero__visual">
              <form class="dispatch-form" action="/choose-your-design" method="get">
                <div class="dispatch-form__head">
                  <span>Formulir kartu · No. 001</span>
                  <span>DEARLY POST</span>
                </div>
                <label class="dispatch-field">
                  <span>Untuk siapa kartu ini?</span>
                  <input type="text" name="recipient" placeholder="Nama penerima" autocomplete="off" />
                </label>
                <label class="dispatch-field">
                  <span>Momen apa?</span>
                  <select name="category">
                    <option value="birthday">Ulang Tahun</option>
                    <option value="wedding">Pernikahan</option>
                    <option value="graduation">Wisuda</option>
                    <option value="anniversary">Ulang Tahun Pernikahan</option>
                    <option value="thank-you">Terima Kasih</option>
                    <option value="congratulations">Selamat</option>
                    <option value="love-friendship">Cinta & Persahabatan</option>
                    <option value="other">Momen Lainnya</option>
                  </select>
                </label>
                <label class="dispatch-field">
                  <span>Dari siapa?</span>
                  <input type="text" name="sender" placeholder="Nama kamu" autocomplete="off" />
                </label>
                <button class="btn btn--primary dispatch-form__submit" type="submit">
                  Buat Kartu
                  <i data-lucide="send" class="icon-sm" aria-hidden="true"></i>
                </button>
                <p class="dispatch-form__fine">Contoh formulir. Nama belum disimpan; isi kartu dilakukan di editor.</p>
              </form>

              <div class="specimen" aria-hidden="true">
                <div class="specimen__card">
                  <div class="specimen__card-head">
                    <span>Contoh kartu</span>
                    <span>01 / 16</span>
                  </div>
                  <strong class="specimen__card-title">Untuk kamu,<br />dengan kecil hati.</strong>
                  <div class="specimen__card-lines"><i></i><i></i><i></i></div>
                  <div class="specimen__stamp">DEARLY<br />POST</div>
                </div>
                <div class="specimen__butterfly">${butterflyGlyph("butterfly-glyph")}</div>
                <p class="specimen__meta">Kartu contoh · dibuat di browser</p>
              </div>
            </div>
          </div>
        </section>

        <section class="rack" id="rak-momen" aria-labelledby="rack-heading">
          <div class="container">
            <div class="rack__head">
              <div>
                <h2 id="rack-heading">Rak momen.</h2>
                <p>Delapan rak, dua desain di setiap rak. Pilih yang paling dekat dengan harimu.</p>
              </div>
              <a class="back-link" href="/categories">
                Lihat semua momen
                <i data-lucide="arrow-up-right" class="icon-sm" aria-hidden="true"></i>
              </a>
            </div>
            <ol class="rack__list">
              ${categories
                .map(
                  (category, index) => /* html */ `
                    <li>
                      <a class="rack-ticket" href="/choose-your-design?category=${encodeURIComponent(category.id)}">
                        <span class="rack-ticket__no" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
                        <span class="rack-ticket__name">${escapeHtml(category.shortName)}</span>
                        <span class="rack-ticket__count">02 desain</span>
                        <i data-lucide="arrow-right" class="icon-sm" aria-hidden="true"></i>
                      </a>
                    </li>
                  `,
                )
                .join("")}
            </ol>
          </div>
        </section>
      </main>

      ${renderFooter()}
    </div>
  `;
}
