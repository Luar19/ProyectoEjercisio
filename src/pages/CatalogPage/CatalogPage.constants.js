export const ALL_CATEGORIES_FILTER = "Todo";

export const CATALOG_PAGE_COPY = {
  regionLabel: "Catálogo de productos",
  eyebrow: "ENCUENTRA TU PRÓXIMO FAVORITO",
  title: "Todos los productos",
  description:
    "Objetos especiales para disfrutar los pequeños momentos de cada día.",
  searchLabel: "Buscar",
  searchPlaceholder: "Busca un producto o categoría",
  filtersLabel: "Filtrar por categoría",
  sortLabel: "Ordenar por",
  oneResult: "1 producto",
  results: (count) => `${count} productos`,
  emptyTitle: "No encontramos productos",
  emptyDescription: "Prueba con otra búsqueda o cambia los filtros.",
  clearFilters: "Limpiar filtros",
};

export const SORT_OPTIONS = [
  { value: "featured", label: "Destacados" },
  { value: "price-low", label: "Precio: menor a mayor" },
  { value: "price-high", label: "Precio: mayor a menor" },
];
