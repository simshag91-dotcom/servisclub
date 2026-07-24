:root {
  --bg: #081120;
  --bg-2: #0f172a;
  --bg-3: #111827;
  --surface: rgba(255, 255, 255, 0.08);
  --surface-2: #ffffff;
  --surface-3: #f8fafc;
  --text: #0f172a;
  --text-light: rgba(255, 255, 255, 0.88);
  --muted: #64748b;
  --line: rgba(148, 163, 184, 0.22);
  --primary: #ef4444;
  --secondary: #2563eb;
  --success-bg: #ecfdf5;
  --success-text: #166534;
  --error-bg: #fef2f2;
  --error-text: #991b1b;
  --shadow: 0 20px 50px rgba(2, 8, 23, 0.12);
  --shadow-soft: 0 10px 25px rgba(2, 8, 23, 0.08);
  --radius: 22px;
  --container: 1200px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  color: var(--text);
  background:
    radial-gradient(circle at top left, rgba(37, 99, 235, 0.06), transparent 25%),
    radial-gradient(circle at top right, rgba(239, 68, 68, 0.06), transparent 25%),
    #ffffff;
  line-height: 1.5;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
select,
textarea {
  font: inherit;
}

.container {
  width: min(var(--container), calc(100% - 32px));
  margin: 0 auto;
}

.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(8, 17, 32, 0.82);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.header__inner {
  min-height: 78px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 14px;
  color: #fff;
}

.logo__icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-weight: 800;
  color: #fff;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  box-shadow: 0 12px 30px rgba(37, 99, 235, 0.25);
}

.logo__text strong {
  display: block;
  font-size: 16px;
}

.logo__text span {
  display: block;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.68);
}

.nav {
  display: flex;
  align-items: center;
  gap: 18px;
}

.nav a {
  color: rgba(255, 255, 255, 0.82);
  font-weight: 600;
  font-size: 14px;
}

.nav a:hover {
  color: #fff;
}

.header__phone {
  color: #fff;
  font-weight: 800;
  white-space: nowrap;
  padding: 12px 16px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.burger {
  display: none;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.08);
  padding: 10px;
  cursor: pointer;
}

.burger span {
  display: block;
  height: 2px;
  background: #fff;
  margin: 5px 0;
  border-radius: 2px;
}

.mobile-menu {
  display: none;
  padding: 0 16px 16px;
  background: rgba(8, 17, 32, 0.97);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.mobile-menu a {
  display: block;
  color: #fff;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.mobile-menu__phone {
  font-weight: 800;
}

.mobile-menu.is-open {
  display: block;
}

.hero {
  padding: 72px 0 48px;
  background:
    radial-gradient(circle at 10% 10%, rgba(37, 99, 235, 0.22), transparent 30%),
    radial-gradient(circle at 90% 0%, rgba(239, 68, 68, 0.22), transparent 28%),
    linear-gradient(180deg, #081120 0%, #0f172a 100%);
  color: #fff;
}

.hero__grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 28px;
  align-items: center;
}

.hero__badge {
  display: inline-flex;
  padding: 10px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 13px;
  font-weight: 700;
}

.hero h1 {
  margin: 18px 0;
  font-size: clamp(36px, 5vw, 66px);
  line-height: 1.02;
  max-width: 760px;
}

.hero h1 span {
  display: block;
  color: rgba(255, 255, 255, 0.78);
}

.hero__text {
  max-width: 700px;
  font-size: 18px;
  color: rgba(255, 255, 255, 0.82);
  margin: 0 0 24px;
}

.hero__features {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
}

.hero__features span {
  padding: 10px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 14px;
  font-weight: 600;
}

.hero__actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 30px;
}

.hero__contacts {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.hero__contact-card {
  min-width: 240px;
  padding: 16px 18px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.hero__contact-card strong {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
}

.hero__contact-card span,
.hero__contact-card a {
  color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
}

.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.25);
}

.hero__form-card {
  border-radius: 24px;
  padding: 26px;
}

.hero__form-card h2 {
  margin: 0 0 8px;
  font-size: 28px;
}

.hero__form-card p {
  margin: 0 0 18px;
  color: rgba(255, 255, 255, 0.78);
}

.field {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 14px 16px;
  outline: none;
  background: #fff;
  color: var(--text);
  transition: 0.2s ease;
}

.field:focus {
  border-color: var(--secondary);
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
}

.field--textarea {
  min-height: 110px;
  resize: vertical;
}

.lead-form,
.panel form,
.calc-send-form {
  display: grid;
  gap: 12px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 0;
  cursor: pointer;
  border-radius: 14px;
  padding: 14px 22px;
  font-weight: 800;
  transition: 0.25s ease;
}

.btn--full {
  width: 100%;
}

.btn--primary {
  background: linear-gradient(135deg, var(--primary), #f97316);
  color: #fff;
  box-shadow: 0 14px 30px rgba(239, 68, 68, 0.24);
}

.btn--primary:hover {
  transform: translateY(-1px);
  filter: brightness(1.02);
}

.btn--secondary {
  color: var(--text);
  background: #eef2ff;
  border: 1px solid #c7d2fe;
}

.btn--light {
  color: var(--text);
  background: #f8fafc;
  border: 1px solid #e5e7eb;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.form-note {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.64);
}

.form-message {
  display: none;
  padding: 12px 14px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
}

.form-message.is-success {
  display: block;
  background: var(--success-bg);
  color: var(--success-text);
}

.form-message.is-error {
  display: block;
  background: var(--error-bg);
  color: var(--error-text);
}

.brands {
  padding: 22px 0;
  background: #fff;
  border-top: 1px solid #eef2f7;
  border-bottom: 1px solid #eef2f7;
}

.brands__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.brands__item {
  border-radius: 18px;
  padding: 20px;
  text-align: center;
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  border: 1px solid #e5e7eb;
  font-weight: 900;
  color: #1e293b;
  letter-spacing: 0.04em;
  box-shadow: var(--shadow-soft);
}

.section {
  padding: 80px 0;
}

.section--dark {
  background:
    radial-gradient(circle at top left, rgba(37, 99, 235, 0.16), transparent 28%),
    linear-gradient(180deg, #0b1220 0%, #111827 100%);
  color: #fff;
}

.section--soft {
  background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
}

.section-head {
  margin-bottom: 34px;
  max-width: 800px;
}

.section-head__label {
  display: inline-block;
  margin-bottom: 10px;
  padding: 8px 12px;
  border-radius: 999px;
  background: #eef2ff;
  color: #3730a3;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.section-head--light .section-head__label {
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.88);
}

.section-head h2 {
  margin: 0 0 12px;
  font-size: clamp(30px, 4vw, 48px);
  line-height: 1.1;
}

.section-head p {
  margin: 0;
  color: var(--muted);
  font-size: 17px;
}

.section-head--light p {
  color: rgba(255, 255, 255, 0.72);
}

.cards {
  display: grid;
  gap: 20px;
}

.cards--3 {
  grid-template-columns: repeat(3, 1fr);
}

.cards--4 {
  grid-template-columns: repeat(4, 1fr);
}

.card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: var(--radius);
  padding: 24px;
  box-shadow: var(--shadow-soft);
}

.card--dark {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #fff;
  box-shadow: none;
}

.card__icon {
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  border-radius: 16px;
  color: #fff;
  font-weight: 900;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  margin-bottom: 14px;
}

.card h3 {
  margin: 0 0 10px;
  font-size: 22px;
}

.card p {
  margin: 0;
  color: var(--muted);
}

.card--dark p {
  color: rgba(255, 255, 255, 0.72);
}

.split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.panel {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: var(--radius);
  padding: 24px;
  box-shadow: var(--shadow);
}

.panel--accent {
  background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
}

.panel h3 {
  margin: 0 0 10px;
  font-size: 28px;
}

.panel__text {
  margin: 0 0 18px;
  color: var(--muted);
}

.calc-result {
  margin-top: 4px;
  padding: 18px;
  border-radius: 18px;
  background: linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%);
  border: 1px dashed #cbd5e1;
}

.calc-result span {
  display: block;
  font-size: 14px;
  color: var(--muted);
}

.calc-result strong {
  display: block;
  font-size: 36px;
  line-height: 1.1;
  margin: 8px 0;
  color: var(--primary);
}

.calc-result p {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
}

.model-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.model-tags span {
  padding: 12px 16px;
  border-radius: 999px;
  background: #fff;
  border: 1px solid #e5e7eb;
  font-weight: 700;
  color: #1e293b;
  box-shadow: var(--shadow-soft);
}

.certificate__tag {
  display: inline-block;
  margin-bottom: 12px;
  padding: 8px 12px;
  border-radius: 999px;
  background: #eef2ff;
  color: #3730a3;
  font-size: 12px;
  font-weight: 800;
}

.blog-card {
  overflow: hidden;
  border-radius: var(--radius);
  border: 1px solid #e5e7eb;
  background: #fff;
  box-shadow: var(--shadow-soft);
}

.blog-card__cover {
  min-height: 190px;
  padding: 20px;
  display: flex;
  align-items: flex-end;
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.06em;
  background:
    linear-gradient(180deg, rgba(2, 8, 23, 0.1), rgba(2, 8, 23, 0.7)),
    linear-gradient(135deg, #1e293b, #334155);
}

.blog-card__body {
  padding: 22px;
}

.blog-card__body h3 {
  margin: 0 0 10px;
  font-size: 22px;
}

.blog-card__body p {
  margin: 0 0 12px;
  color: var(--muted);
}

.blog-card__body a {
  color: var(--secondary);
  font-weight: 800;
}

.review__stars {
  color: #f59e0b;
  margin-bottom: 10px;
  font-size: 18px;
}

.faq {
  display: grid;
  gap: 14px;
}

.faq__item {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  padding: 18px 20px;
  box-shadow: var(--shadow-soft);
}

.faq__item summary {
  cursor: pointer;
  font-weight: 800;
  list-style: none;
}

.faq__item summary::-webkit-details-marker {
  display: none;
}

.faq__item p {
  margin: 12px 0 0;
  color: var(--muted);
}

.contacts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.contacts__list {
  list-style: none;
  padding: 0;
  margin: 0 0 18px;
}

.contacts__list li {
  margin-bottom: 10px;
  color: #334155;
}

.contacts__buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 22px;
}

.contacts__form {
  margin-top: 10px;
}

.contacts__map {
  overflow: hidden;
  border-radius: var(--radius);
  border: 1px solid #e5e7eb;
  box-shadow: var(--shadow);
  background: #e5e7eb;
}

.contacts__map iframe {
  width: 100%;
  min-height: 100%;
  height: 100%;
  min-height: 480px;
  border: 0;
}

.floating-call {
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 120;
  padding: 14px 18px;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--primary), #f97316);
  color: #fff;
  font-weight: 800;
  box-shadow: 0 18px 40px rgba(239, 68, 68, 0.35);
}

.footer {
  padding: 28px 0;
  background: #081120;
  color: rgba(255, 255, 255, 0.78);
}

.footer__inner {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.footer a {
  color: #fff;
  font-weight: 700;
}

@media (max-width: 1080px) {
  .nav,
  .header__phone {
    display: none;
  }

  .burger {
    display: block;
  }

  .hero__grid,
  .split,
  .contacts {
    grid-template-columns: 1fr;
  }

  .cards--3,
  .cards--4,
  .brands__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 720px) {
  .section {
    padding: 60px 0;
  }

  .cards--3,
  .cards--4,
  .brands__grid,
  .form-grid {
    grid-template-columns: 1fr;
  }

  .hero {
    padding-top: 42px;
  }

  .hero__form-card,
  .panel,
  .card,
  .blog-card__body {
    padding: 18px;
  }

  .hero__contact-card {
    width: 100%;
  }

  .logo__text span {
    display: none;
  }

  .footer__inner {
    flex-direction: column;
  }

  .floating-call {
    right: 14px;
    bottom: 14px;
    padding: 12px 16px;
  }
}
