import styled, { css } from "styled-components";
import theme from "@/styles/theme.js";

export const CatalogPageMain = styled.main`
  width: min(1120px, 82%);
  min-height: 60vh;
  margin: 0 auto;
  padding: 76px 0 96px;

  @media (max-width: 900px) {
    width: 88%;
  }

  @media (max-width: 680px) {
    width: 86%;
    padding: 48px 0 68px;
  }
`;

export const CatalogIntro = styled.header`
  max-width: 620px;
  margin-bottom: 38px;

  > p {
    margin: 0 0 11px;
    color: #89938a;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.19em;
  }
`;

export const CatalogTitle = styled.h1`
  margin: 0;
  color: ${theme.colors.ink};
  font-family: ${theme.fonts.heading};
  font-size: clamp(30px, 4vw, 46px);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1.12;
`;

export const CatalogDescription = styled.p`
  max-width: 500px;
  margin: 15px 0 0;
  color: ${theme.colors.muted};
  font-size: 14px;
  line-height: 1.7;
`;

export const CatalogControls = styled.div`
  display: grid;
  grid-template-columns: minmax(210px, 1fr) auto auto;
  align-items: end;
  gap: 20px;
  padding: 20px 0 17px;
  border-top: 1px solid ${theme.colors.line};
  border-bottom: 1px solid ${theme.colors.line};

  @media (max-width: 900px) {
    grid-template-columns: minmax(180px, 1fr) auto;
  }

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
    align-items: stretch;
    gap: 16px;
  }
`;

export const SearchField = styled.label`
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 8px;

  > span {
    color: #707a72;
    font-size: 10px;
    font-weight: 600;
  }

  > select {
    min-width: 176px;
    height: 39px;
    padding: 0 30px 0 11px;
    border: 1px solid ${theme.colors.line};
    border-radius: 5px;
    color: ${theme.colors.ink};
    background: #fff;
    font: inherit;
    font-size: 11px;
  }

  @media (max-width: 680px) {
    > select {
      width: 100%;
    }
  }

  ${({ $compact }) =>
    $compact &&
    css`
      @media (max-width: 900px) and (min-width: 681px) {
        grid-column: 2;
        grid-row: 1;
      }
    `}
`;

export const SearchInput = styled.input`
  width: 100%;
  height: 39px;
  padding: 0 12px;
  border: 1px solid ${theme.colors.line};
  border-radius: 5px;
  color: ${theme.colors.ink};
  background: #fff;
  font: inherit;
  font-size: 11px;

  &::placeholder {
    color: #a1a7a1;
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.green};
    outline-offset: 2px;
  }
`;

export const FilterList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;

  @media (max-width: 900px) {
    grid-column: 1 / -1;
    grid-row: 2;
  }

  @media (max-width: 680px) {
    grid-column: auto;
    grid-row: auto;
    overflow-x: auto;
    flex-wrap: nowrap;
    padding: 1px 1px 5px;
  }
`;

export const FilterButton = styled.button`
  flex: 0 0 auto;
  padding: 9px 13px;
  border: 1px solid ${({ $active }) =>
    $active ? theme.colors.green : "transparent"};
  border-radius: 5px;
  color: ${({ $active }) => ($active ? "#fff" : "#727c74")};
  background: ${({ $active }) =>
    $active ? theme.colors.green : "transparent"};
  font-size: 10px;
  cursor: pointer;
  transition: color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: ${theme.colors.green};
    color: #fff;
    background: ${theme.colors.green};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.green};
    outline-offset: 2px;
  }
`;

export const ResultsBar = styled.p`
  margin: 19px 0 17px;
  color: #858e86;
  font-size: 11px;
`;

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px 18px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 680px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 12px;
  }
`;

export const EmptyState = styled.div`
  display: flex;
  min-height: 230px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-align: center;

  strong {
    color: ${theme.colors.ink};
    font-family: ${theme.fonts.heading};
    font-size: 18px;
    font-weight: 600;
  }

  span {
    color: ${theme.colors.muted};
    font-size: 12px;
  }

  button {
    margin-top: 7px;
    padding: 10px 14px;
    border: 0;
    border-radius: 5px;
    color: #fff;
    background: ${theme.colors.green};
    font: inherit;
    font-size: 11px;
    cursor: pointer;
  }
`;
