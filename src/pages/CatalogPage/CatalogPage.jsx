import { useMemo, useState } from "react";
import { categories, products } from "@/data/storeData.js";
import ProductCard from "@/components/molecules/ProductCard/ProductCard.jsx";
import {
  CatalogPageMain,
  CatalogIntro,
  CatalogTitle,
  CatalogDescription,
  CatalogControls,
  SearchField,
  SearchInput,
  FilterList,
  FilterButton,
  ResultsBar,
  ProductGrid,
  EmptyState,
} from "@/pages/CatalogPage/CatalogPage.styles.js";
import {
  ALL_CATEGORIES_FILTER,
  CATALOG_PAGE_COPY,
  SORT_OPTIONS,
} from "@/pages/CatalogPage/CatalogPage.constants.js";

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES_FILTER);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");

  const visibleProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase("es-MX");
    const filteredProducts = products.filter((product) => {
      const matchesCategory =
        activeCategory === ALL_CATEGORIES_FILTER ||
        product.category === activeCategory;
      const matchesSearch =
        !normalizedSearch ||
        `${product.name} ${product.category}`
          .toLocaleLowerCase("es-MX")
          .includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });

    if (sortOrder === "price-low") {
      return [...filteredProducts].sort(
        (a, b) => getPriceValue(a.price) - getPriceValue(b.price),
      );
    }

    if (sortOrder === "price-high") {
      return [...filteredProducts].sort(
        (a, b) => getPriceValue(b.price) - getPriceValue(a.price),
      );
    }

    return filteredProducts;
  }, [activeCategory, searchTerm, sortOrder]);

  return (
    <CatalogPageMain aria-label={CATALOG_PAGE_COPY.regionLabel}>
      <CatalogIntro>
        <p>{CATALOG_PAGE_COPY.eyebrow}</p>
        <CatalogTitle>{CATALOG_PAGE_COPY.title}</CatalogTitle>
        <CatalogDescription>{CATALOG_PAGE_COPY.description}</CatalogDescription>
      </CatalogIntro>

      <CatalogControls>
        <SearchField>
          <span>{CATALOG_PAGE_COPY.searchLabel}</span>
          <SearchInput
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder={CATALOG_PAGE_COPY.searchPlaceholder}
          />
        </SearchField>

        <FilterList aria-label={CATALOG_PAGE_COPY.filtersLabel}>
          {[ALL_CATEGORIES_FILTER, ...categories.map(({ name }) => name)].map(
            (category) => (
              <FilterButton
                key={category}
                type="button"
                $active={activeCategory === category}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </FilterButton>
            ),
          )}
        </FilterList>

        <SearchField $compact>
          <span>{CATALOG_PAGE_COPY.sortLabel}</span>
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            aria-label={CATALOG_PAGE_COPY.sortLabel}
          >
            {SORT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </SearchField>
      </CatalogControls>

      <ResultsBar aria-live="polite">
        {visibleProducts.length === 1
          ? CATALOG_PAGE_COPY.oneResult
          : CATALOG_PAGE_COPY.results(visibleProducts.length)}
      </ResultsBar>

      {visibleProducts.length > 0 ? (
        <ProductGrid>
          {visibleProducts.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </ProductGrid>
      ) : (
        <EmptyState>
          <strong>{CATALOG_PAGE_COPY.emptyTitle}</strong>
          <span>{CATALOG_PAGE_COPY.emptyDescription}</span>
          <button
            type="button"
            onClick={() => {
              setActiveCategory(ALL_CATEGORIES_FILTER);
              setSearchTerm("");
            }}
          >
            {CATALOG_PAGE_COPY.clearFilters}
          </button>
        </EmptyState>
      )}
    </CatalogPageMain>
  );
}

function getPriceValue(price) {
  return Number(price.replace(/[^\d.]/g, ""));
}
