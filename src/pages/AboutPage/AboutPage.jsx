import { AboutPageMain } from "@/pages/AboutPage/AboutPage.styles.js";
import {
  ABOUT_PAGE_LABEL,
  ABOUT_PAGE_COPY,
} from "@/pages/AboutPage/AboutPage.constants.js";

export default function AboutPage() {
  return (
    <AboutPageMain aria-label={ABOUT_PAGE_LABEL}>
      <div className="about-content">
        <div className="about-copy">
          <p className="eyebrow">{ABOUT_PAGE_COPY.eyebrow}</p>
          <h1>{ABOUT_PAGE_COPY.title}</h1>
          <p className="description">{ABOUT_PAGE_COPY.description}</p>
          <a className="about-cta" href="/catalogo">
            {ABOUT_PAGE_COPY.cta} <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="about-visual" aria-hidden="true">
          <div className="sun" />
          <div className="bowl" />
          <div className="leaf leaf-one" />
          <div className="leaf leaf-two" />
          <div className="vase">
            <span />
          </div>
        </div>
      </div>

      <div className="about-stats" aria-label="Datos de nuestra tienda">
        {ABOUT_PAGE_COPY.values.map((item) => (
          <div className="stat" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </AboutPageMain>
  );
}
