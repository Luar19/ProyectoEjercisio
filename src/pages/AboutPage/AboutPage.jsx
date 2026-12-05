<<<<<<< HEAD
import { AboutPageMain } from "@/pages/AboutPage/AboutPage.styles.js";
=======
import Eyebrow from "@/components/atoms/Eyebrow/Eyebrow.jsx";
import ActionLink from "@/components/atoms/ActionLink/ActionLink.jsx";
import {
  AboutPageMain,
  Hero,
  HeroContent,
  HeroVisual,
  VisualCard,
  StorySection,
  StoryText,
  StoryImage,
  ValuesGrid,
  ValueCard,
  Stats,
  Stat,
  ClosingSection,
} from "@/pages/AboutPage/AboutPage.styles.js";
>>>>>>> Develop
import {
  ABOUT_PAGE_LABEL,
  ABOUT_PAGE_COPY,
} from "@/pages/AboutPage/AboutPage.constants.js";

export default function AboutPage() {
  return (
    <AboutPageMain aria-label={ABOUT_PAGE_LABEL}>
<<<<<<< HEAD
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
=======
      <Hero>
        <HeroContent>
          <Eyebrow>{ABOUT_PAGE_COPY.heroEyebrow}</Eyebrow>
          <h1>{ABOUT_PAGE_COPY.heroTitle}</h1>
          <p>{ABOUT_PAGE_COPY.heroDescription}</p>
          <ActionLink href="/catalogo" variant="primary">
            Explorar la tienda <span aria-hidden="true">→</span>
          </ActionLink>
        </HeroContent>

        <HeroVisual aria-label="Detalle artesanal de Mercado Simple">
          <VisualCard $position="top">Cuidado en cada detalle</VisualCard>
          <VisualCard $position="bottom">Diseños que se quedan contigo</VisualCard>
          <span className="orbit orbit-one" />
          <span className="orbit orbit-two" />
          <span className="product-mark" aria-hidden="true">M</span>
        </HeroVisual>
      </Hero>

      <StorySection>
        <StoryText>
          <Eyebrow>{ABOUT_PAGE_COPY.storyEyebrow}</Eyebrow>
          <h2>{ABOUT_PAGE_COPY.storyTitle}</h2>
          <p>{ABOUT_PAGE_COPY.storyParagraphOne}</p>
          <p>{ABOUT_PAGE_COPY.storyParagraphTwo}</p>
        </StoryText>

        <StoryImage>
          <span className="leaf leaf-one" />
          <span className="leaf leaf-two" />
          <div>
            <strong>Desde 2021</strong>
            <span>haciendo de lo cotidiano algo especial</span>
          </div>
        </StoryImage>
      </StorySection>

      <Stats>
        {ABOUT_PAGE_COPY.stats.map((stat) => (
          <Stat key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </Stat>
        ))}
      </Stats>

      <section aria-labelledby="values-title">
        <div className="section-heading">
          <Eyebrow>{ABOUT_PAGE_COPY.valuesEyebrow}</Eyebrow>
          <h2 id="values-title">{ABOUT_PAGE_COPY.valuesTitle}</h2>
        </div>
        <ValuesGrid>
          {ABOUT_PAGE_COPY.values.map((value, index) => (
            <ValueCard key={value.title}>
              <span className="value-number">0{index + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </ValueCard>
          ))}
        </ValuesGrid>
      </section>

      <ClosingSection>
        <div>
          <Eyebrow>{ABOUT_PAGE_COPY.closingEyebrow}</Eyebrow>
          <h2>{ABOUT_PAGE_COPY.closingTitle}</h2>
        </div>
        <ActionLink href="/catalogo" variant="outline">
          Descubre nuestros productos <span aria-hidden="true">→</span>
        </ActionLink>
      </ClosingSection>
>>>>>>> Develop
    </AboutPageMain>
  );
}
