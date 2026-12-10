import { renderPageFrame } from "../../components/pageFrame.js";
import { renderNavbar } from "../../components/navbar.js";
import { renderFooter } from "../../components/footer.js";
import { steps } from "../../data/steps.js";

export function renderHowItWorksPage() {
  return /* html */ `
    <div class="page page--how">
      ${renderPageFrame()}
      <a class="skip-link" href="#main-content">Lewati ke konten utama</a>
      ${renderNavbar()}

      <main class="how-main" id="main-content">
        <div class="container">
          <a class="back-link" href="/" data-link>
            <i data-lucide="arrow-left" class="icon-sm"></i>
            Kembali ke beranda
          </a>
          <section class="section section--story">
            <div class="story-intro">
              <h1 class="story-intro__title">Dari pikiran kecil jadi kartu yang sampai.</h1>
              <p class="story-intro__lead">Tidak perlu akun. Tidak perlu unduh aplikasi. Cukup pilih momen, isi kartu, dan kirim satu tautan yang bisa dibuka penerima.</p>
              <span class="story-intro-rule" aria-hidden="true"></span>
            </div>
            <div class="story-steps">
              ${steps
                .map(
                  (step, index) => `
                  <article class="story-step story-step--${index % 2 === 0 ? "left" : "right"}">
                    <div class="story-step__copy">
                      <h2>${step.title}</h2>
                      <p>${step.description}</p>
                      <span class="story-step__rule" aria-hidden="true"></span>
                    </div>
                    <figure class="story-step__visual" role="img" aria-label="${step.visualLabel}">
                      <span class="story-step__counter">0${index + 1} / 03</span>
                      <span class="story-step__scene story-step__scene--${index + 1}" aria-hidden="true">
                        <span class="story-step__paper">
                          <span class="story-step__paper-line"></span>
                          <span class="story-step__paper-line"></span>
                          <span class="story-step__paper-line"></span>
                        </span>
                        <span class="story-step__seal">${index === 0 ? "Pilih" : index === 1 ? "Isi" : "Kirim"}</span>
                      </span>
                    </figure>
                  </article>
                `,
                )
                .join("")}
            </div>
          </section>
        </div>
      </main>
      ${renderFooter()}
    </div>
  `;
}
