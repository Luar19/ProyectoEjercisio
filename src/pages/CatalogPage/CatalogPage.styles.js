import styled from "styled-components";
import theme from "@/styles/theme.js";

export const CatalogPageMain = styled.main`
  min-height: 36vh;
  background: ${theme.colors.white};
`;

export const CatalogHero = styled.section`
  width: min(1120px, 82%);
  min-height: 420px;
  display: grid;
  grid-template-columns: 0.78fr 1.22fr;
  align-items: center;
  gap: 48px;
  margin: 0 auto;
  padding: 54px 0 58px;

  @media (max-width: 900px) {
    width: 88%;
  }

  @media (max-width: 680px) {
    width: 86%;
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 42px 0 44px;
  }
`;

export const HeroEyebrow = styled.p`
  margin: 0 0 15px;
  color: #7a8e75;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
`;

export const HeroTitle = styled.h1`
  max-width: 460px;
  margin: 0;
  font-family: ${theme.fonts.heading};
  font-size: clamp(44px, 5.4vw, 72px);
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.075em;

  span {
    display: block;
    color: #84977b;
    font-weight: 500;
  }

  @media (max-width: 680px) {
    font-size: clamp(43px, 13vw, 58px);
  }
`;

export const HeroText = styled.p`
  max-width: 330px;
  margin: 22px 0 0;
  color: ${theme.colors.muted};
  font-size: 14px;
  line-height: 1.7;
`;

export const HeroImage = styled.img`
  width: 100%;
  height: 316px;
  display: block;
  border-radius: 160px 160px 8px 8px;
  object-fit: cover;
  object-position: center 58%;

  @media (max-width: 680px) {
    height: 260px;
  }
`;

export const CatalogLayout = styled.div`
  width: min(1120px, 82%);
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr);
  gap: 42px;
  margin: 0 auto;
  padding: 38px 0 92px;
  border-top: 1px solid ${theme.colors.line};

  @media (max-width: 900px) {
    width: 88%;
  }

  @media (max-width: 680px) {
    width: 86%;
    grid-template-columns: 1fr;
    gap: 28px;
    padding-bottom: 68px;
  }
`;

export const Sidebar = styled.aside`
  align-self: start;

  @media (max-width: 680px) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 8px;
  }
`;

export const SearchBox = styled.div`
  margin-bottom: 30px;

  label {
    display: block;
    margin-bottom: 9px;
    color: #657366;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  input {
    width: 100%;
    height: 43px;
    border: 1px solid ${theme.colors.line};
    border-radius: 5px;
    padding: 0 12px;
    color: ${theme.colors.ink};
    background: ${theme.colors.cream};
    font: inherit;
    font-size: 12px;
  }

  input::placeholder {
    color: #9aa098;
  }

  @media (max-width: 680px) {
    grid-column: 1 / -1;
  }
`;

export const SidebarTitle = styled.h2`
  margin: 0 0 10px;
  font-family: ${theme.fonts.heading};
  font-size: 13px;

  @media (max-width: 680px) {
    grid-column: 1 / -1;
  }
`;

export const CategoryFilter = styled.button`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 0;
  border-bottom: 1px solid ${theme.colors.line};
  padding: 12px 2px;
  color: ${({ $active }) => ($active ? theme.colors.green : "#7d857d")};
  background: transparent;
  font-size: 11px;
  text-align: left;
  cursor: pointer;

  span:last-child {
    min-width: 24px;
    padding: 3px 6px;
    border-radius: 20px;
    background: ${({ $active }) => ($active ? theme.colors.green : "#f0f1eb")};
    color: ${({ $active }) => ($active ? "#fff" : "#8b9289")};
    font-size: 9px;
    text-align: center;
  }

  &:hover {
    color: ${theme.colors.green};
  }
`;

export const CatalogContent = styled.div`
  min-width: 0;
`;

export const Toolbar = styled.div`
  min-height: 45px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 17px;

  label {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #8b938b;
    font-size: 9px;
    font-weight: 700;
  }

  @media (max-width: 680px) {
    align-items: center;
  }
`;

export const ResultsCount = styled.p`
  margin: 12px 0 0;
  color: #8b938b;
  font-size: 10px;

  strong {
    color: ${theme.colors.ink};
    font-size: 12px;
  }

  @media (max-width: 680px) {
    margin-top: 0;
  }
`;

export const SortSelect = styled.select`
  height: 38px;
  border: 1px solid ${theme.colors.line};
  border-radius: 5px;
  padding: 0 30px 0 10px;
  color: ${theme.colors.ink};
  background: ${theme.colors.white};
  font: inherit;
  font-size: 10px;
  cursor: pointer;
`;

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 34px 17px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 680px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 26px 12px;
  }
`;

export const CatalogEmpty = styled.div`
  min-height: 280px;
  display: grid;
  place-content: center;
  border: 1px dashed ${theme.colors.line};
  border-radius: 8px;
  text-align: center;

  span {
    font-family: ${theme.fonts.heading};
    font-size: 20px;
    font-weight: 600;
  }

  p {
    margin: 8px 0 0;
    color: ${theme.colors.muted};
    font-size: 11px;
  }
`;
