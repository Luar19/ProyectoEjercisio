import styled from "styled-components";
import theme from "@/styles/theme.js";

export const AboutPageMain = styled.main`
  overflow: hidden;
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
    line-height: 0.98;
    letter-spacing: -0.065em;
  }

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
    }
  }

  .leaf {
    position: absolute;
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
  }
`;
