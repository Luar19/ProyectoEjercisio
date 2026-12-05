import { useMemo, useState } from "react";
import { ALL_PRODUCTS_CATEGORY, products } from "@/data/storeData.js";
import ProductCard from "@/components/molecules/ProductCard/ProductCard.jsx";
import {
  CatalogPageMain,
  CatalogHero,
  HeroEyebrow,
  HeroTitle,
  HeroText,
  HeroImage,
  CatalogLayout,
  Sidebar,
  SidebarTitle,
  CategoryFilter,
  SearchBox,
  CatalogContent,
  Toolbar,
  ResultsCount,
  SortSelect,
  ProductGrid,
  CatalogEmpty,
} from "@/pages/CatalogPage/CatalogPage.styles.js";
import { CATALOG_PAGE_LABEL } from "@/pages/CatalogPage/CatalogPage.constants.js";

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState(ALL_PRODUCTS_CATEGORY);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("destacados");

  const categories = [
    ALL_PRODUCTS_CATEGORY,
    ...Array.from(new Set(products.map((product) => product.category))),
  ];

  const visibleProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === ALL_PRODUCTS_CATEGORY ||
        product.category === selectedCategory;
      const matchesSearch =
        !normalizedSearch ||
        `${product.name} ${product.category}`.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === "precio-menor") {
      return [...filtered].sort(
        (a, b) =>
          Number(a.price.replace(/[^0-9]/g, "")) -
          Number(b.price.replace(/[^0-9]/g, "")),
      );
    }
    if (sortBy === "nombre") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <CatalogPageMain aria-label={CATALOG_PAGE_LABEL}>
      <CatalogHero>
        <div>
          <HeroEyebrow>La colección completa</HeroEyebrow>
          <HeroTitle>
            Objetos con
            <span> intención.</span>
          </HeroTitle>
          <HeroText>
            Piezas cuidadas para volver más especial lo cotidiano.
          </HeroText>
        </div>
        <HeroImage
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=85"
          alt="Interior acogedor con objetos decorativos"
        />
      </CatalogHero>

      <CatalogLayout>
        <Sidebar aria-label="Filtros del catálogo">
          <SearchBox>
            <label htmlFor="catalog-search">Buscar</label>
            <input
              id="catalog-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Nombre o categoría"
            />
          </SearchBox>

          <SidebarTitle>Categorías</SidebarTitle>
          {categories.map((category) => (
            <CategoryFilter
              key={category}
              type="button"
              $active={selectedCategory === category}
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              <span>{category}</span>
              <span>
                {category === ALL_PRODUCTS_CATEGORY
                  ? products.length
                  : products.filter((product) => product.category === category).length}
              </span>
            </CategoryFilter>
          ))}
        </Sidebar>

        <CatalogContent>
          <Toolbar>
            <ResultsCount>
              <strong>{visibleProducts.length}</strong>{" "}
              {visibleProducts.length === 1 ? "producto" : "productos"}
            </ResultsCount>
            <label>
              Ordenar
              <SortSelect
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="destacados">Destacados</option>
                <option value="precio-menor">Precio: menor a mayor</option>
                <option value="nombre">Nombre</option>
              </SortSelect>
            </label>
          </Toolbar>

          {visibleProducts.length > 0 ? (
            <ProductGrid>
              {visibleProducts.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </ProductGrid>
          ) : (
            <CatalogEmpty>
              <span>Sin coincidencias</span>
              <p>Prueba otra categoría o busca por un nombre diferente.</p>
            </CatalogEmpty>
          )}
        </CatalogContent>
      </CatalogLayout>
    </CatalogPageMain>
  );
}
