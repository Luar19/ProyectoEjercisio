import styled from "styled-components";
import theme from "@/styles/theme.js";

export const AboutPageMain = styled.main`
  overflow: hidden;
<<<<<<< HEAD
  background: ${theme.colors.cream};

  .about-content {
    min-height: 560px;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(360px, 0.8fr);
    align-items: center;
    gap: 48px;
    max-width: ${theme.layout.contentWidth};
    margin: 0 auto;
    padding: 72px 32px;
  }

  .eyebrow {
    color: ${theme.colors.green};
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.18em;
  }

  h1 {
    max-width: 650px;
    margin: 16px 0 22px;
    color: ${theme.colors.ink};
    font-family: ${theme.fonts.heading};
    font-size: clamp(44px, 6vw, 76px);
    font-weight: 650;
=======
  color: ${theme.colors.ink};

  h1,
  h2,
  h3 {
    font-family: ${theme.fonts.heading};
  }

  .section-heading {
    max-width: ${theme.layout.contentWidth};
    margin: 0 auto 35px;
  }

  & > section:nth-of-type(3) {
    padding: 90px max(9%, calc((100% - ${theme.layout.contentWidth}) / 2));
  }

  @media (max-width: 680px) {
    & > section:nth-of-type(3) {
      padding: 70px 6%;
    }
  }
`;

export const Hero = styled.section`
  min-height: 520px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(380px, 0.85fr);
  align-items: center;
  gap: 50px;
  padding: 65px max(9%, calc((100% - ${theme.layout.contentWidth}) / 2));
  background:
    radial-gradient(circle at 20% 10%, rgba(255, 255, 255, 0.95), transparent 28%),
    #edf1e7;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
    padding: 55px 6%;
  }
`;

export const HeroContent = styled.div`
  max-width: 590px;

  h1 {
    max-width: 530px;
    margin: 16px 0 20px;
    font-size: clamp(48px, 6vw, 78px);
>>>>>>> Develop
    line-height: 0.98;
    letter-spacing: -0.065em;
  }

<<<<<<< HEAD
  .description {
    max-width: 560px;
    margin: 0 0 30px;
    color: ${theme.colors.muted};
    font-size: 16px;
    line-height: 1.75;
  }

  .about-cta {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    border-radius: 999px;
    padding: 15px 22px;
    background: ${theme.colors.ink};
    color: ${theme.colors.white};
    text-decoration: none;
    font-size: 13px;
    font-weight: 700;
    transition: transform 180ms ease, background 180ms ease;

    &:hover {
      transform: translateY(-3px);
      background: ${theme.colors.green};
    }
  }

  .about-visual {
    position: relative;
    height: 420px;
    border-radius: 50% 50% 22px 22px;
    background: #dde5d3;
  }

  .sun {
    position: absolute;
    top: 48px;
    right: 55px;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    background: #efb95d;
  }

  .bowl {
    position: absolute;
    bottom: 66px;
    left: 50%;
    width: 240px;
    height: 74px;
    transform: translateX(-50%);
    border-radius: 20px 20px 120px 120px;
    background: #fffaf0;
    box-shadow: inset 0 -12px 0 #e9dfc9;
  }

  .vase {
    position: absolute;
    left: 92px;
    bottom: 120px;
    width: 84px;
    height: 150px;
    border-radius: 35px 35px 18px 18px;
    background: ${theme.colors.green};

    span {
      position: absolute;
      top: -28px;
      left: 22px;
      width: 40px;
      height: 38px;
      border-radius: 8px 8px 4px 4px;
      background: ${theme.colors.green};
=======
  p {
    max-width: 500px;
    margin: 0 0 30px;
    color: ${theme.colors.muted};
    font-size: 16px;
    line-height: 1.8;
  }

  @media (max-width: 680px) {
    h1 {
      font-size: 43px;
    }
  }
`;

export const HeroVisual = styled.div`
  position: relative;
  min-height: 390px;
  border-radius: 210px 210px 28px 28px;
  background: linear-gradient(145deg, #dbe5d2, #bdcbb2);
  isolation: isolate;

  .product-mark {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 2;
    display: grid;
    width: 125px;
    height: 125px;
    place-items: center;
    transform: translate(-50%, -50%) rotate(-6deg);
    border-radius: 50%;
    background: ${theme.colors.cream};
    color: ${theme.colors.green};
    font-family: ${theme.fonts.heading};
    font-size: 68px;
    font-weight: 800;
    box-shadow: 0 22px 50px rgba(48, 73, 58, 0.16);
  }

  .orbit {
    position: absolute;
    left: 50%;
    top: 50%;
    border: 1px solid rgba(53, 90, 69, 0.28);
    border-radius: 50%;
  }

  .orbit-one {
    width: 230px;
    height: 230px;
    transform: translate(-50%, -50%);
  }

  .orbit-two {
    width: 310px;
    height: 310px;
    transform: translate(-50%, -50%) rotate(30deg);
  }

  @media (max-width: 820px) {
    min-height: 360px;
  }
`;

export const VisualCard = styled.div`
  position: absolute;
  z-index: 4;
  max-width: 170px;
  padding: 12px 16px;
  border: 1px solid rgba(53, 90, 69, 0.12);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 12px 30px rgba(48, 73, 58, 0.12);
  font-family: ${theme.fonts.heading};
  font-size: 12px;
  font-weight: 700;
  ${({ $position }) =>
    $position === "top"
      ? "right: -18px; top: 48px;"
      : "left: -24px; bottom: 40px;"}

  @media (max-width: 680px) {
    ${({ $position }) =>
      $position === "top"
        ? "right: 8px; top: 38px;"
        : "left: 8px; bottom: 30px;"}
  }
`;

export const StorySection = styled.section`
  display: grid;
  grid-template-columns: 1fr 0.82fr;
  align-items: center;
  gap: 85px;
  max-width: ${theme.layout.contentWidth};
  margin: 0 auto;
  padding: 110px 0;

  @media (max-width: 1200px) {
    margin: 0 6%;
  }

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
    gap: 45px;
    padding: 75px 0;
  }
`;

export const StoryText = styled.div`
  h2 {
    max-width: 500px;
    margin: 14px 0 24px;
    font-size: clamp(38px, 5vw, 58px);
    line-height: 1.04;
    letter-spacing: -0.055em;
  }

  p {
    max-width: 560px;
    color: ${theme.colors.muted};
    font-size: 15px;
    line-height: 1.85;
  }
`;

export const StoryImage = styled.div`
  position: relative;
  min-height: 430px;
  overflow: hidden;
  border-radius: 24px 24px 160px 24px;
  background:
    linear-gradient(135deg, rgba(53, 90, 69, 0.12), rgba(53, 90, 69, 0.5)),
    #b8c9ae;

  &::after {
    content: "";
    position: absolute;
    right: -30px;
    bottom: -90px;
    width: 280px;
    height: 280px;
    border: 38px solid rgba(246, 246, 240, 0.6);
    border-radius: 50%;
  }

  div {
    position: absolute;
    left: 30px;
    bottom: 30px;
    z-index: 3;
    display: flex;
    max-width: 220px;
    flex-direction: column;
    gap: 4px;
    padding: 18px;
    border-radius: 14px;
    background: ${theme.colors.cream};

    strong {
      font-family: ${theme.fonts.heading};
      font-size: 22px;
    }

    span {
      color: ${theme.colors.muted};
      font-size: 11px;
      line-height: 1.5;
>>>>>>> Develop
    }
  }

  .leaf {
    position: absolute;
<<<<<<< HEAD
    width: 58px;
    height: 150px;
    border-radius: 100% 0 100% 0;
    background: #86a082;
  }

  .leaf-one {
    left: 84px;
    bottom: 235px;
    transform: rotate(-28deg);
  }

  .leaf-two {
    left: 125px;
    bottom: 245px;
    transform: rotate(30deg) scale(0.82);
  }

  .about-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-top: 1px solid ${theme.colors.line};
    background: ${theme.colors.white};
  }

  .stat {
    min-height: 130px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-right: 1px solid ${theme.colors.line};

    &:last-child {
      border-right: 0;
    }

    strong {
      color: ${theme.colors.green};
      font-family: ${theme.fonts.heading};
      font-size: 32px;
    }

    span {
      margin-top: 6px;
      color: ${theme.colors.muted};
      font-size: 12px;
    }
  }

  @media (max-width: 760px) {
    .about-content {
      grid-template-columns: 1fr;
      padding: 54px 24px;
    }

    h1 {
      font-size: 43px;
    }

    .about-visual {
      height: 350px;
    }

    .about-stats {
      grid-template-columns: 1fr;
    }

    .stat {
      min-height: 105px;
      border-right: 0;
      border-bottom: 1px solid ${theme.colors.line};
    }
=======
    z-index: 2;
    width: 95px;
    height: 160px;
    border-radius: 100% 0 100% 0;
    background: ${theme.colors.green};
    transform: rotate(28deg);
  }

  .leaf-one {
    right: 60px;
    top: 55px;
  }

  .leaf-two {
    right: 145px;
    top: 120px;
    width: 65px;
    height: 115px;
    opacity: 0.72;
  }
`;

export const Stats = styled.section`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  max-width: ${theme.layout.contentWidth};
  margin: 0 auto 100px;
  border-top: 1px solid ${theme.colors.line};
  border-bottom: 1px solid ${theme.colors.line};

  @media (max-width: 1200px) {
    margin: 0 6% 80px;
  }

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`;

export const Stat = styled.div`
  display: flex;
  min-height: 130px;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  text-align: center;

  & + & {
    border-left: 1px solid ${theme.colors.line};
  }

  strong {
    font-family: ${theme.fonts.heading};
    font-size: 34px;
  }

  span {
    margin-top: 5px;
    color: ${theme.colors.muted};
    font-size: 11px;
  }

  @media (max-width: 680px) {
    & + & {
      border-left: 0;
      border-top: 1px solid ${theme.colors.line};
    }
  }
`;

export const ValuesGrid = styled.div`
  max-width: ${theme.layout.contentWidth};
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: 0 auto;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

export const ValueCard = styled.article`
  min-height: 220px;
  padding: 30px;
  border: 1px solid ${theme.colors.line};
  border-radius: 18px;
  background: ${theme.colors.white};
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 18px 40px rgba(38, 53, 45, 0.08);
  }

  .value-number {
    display: grid;
    width: 42px;
    height: 42px;
    place-items: center;
    border-radius: 50%;
    background: ${theme.colors.cream};
    color: ${theme.colors.green};
    font-size: 11px;
    font-weight: 800;
  }

  h3 {
    margin: 28px 0 10px;
    font-size: 20px;
  }

  p {
    margin: 0;
    color: ${theme.colors.muted};
    font-size: 13px;
    line-height: 1.75;
  }
`;

export const ClosingSection = styled.section`
  display: flex;
  min-height: 250px;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  margin-top: 90px;
  padding: 55px max(9%, calc((100% - ${theme.layout.contentWidth}) / 2));
  background: ${theme.colors.ink};
  color: ${theme.colors.white};

  h2 {
    max-width: 650px;
    margin: 12px 0 0;
    font-size: clamp(34px, 4vw, 52px);
    line-height: 1.08;
    letter-spacing: -0.055em;
  }

  @media (max-width: 820px) {
    align-items: flex-start;
    flex-direction: column;
>>>>>>> Develop
  }
`;
