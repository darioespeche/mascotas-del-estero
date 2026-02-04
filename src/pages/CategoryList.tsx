import React, { useMemo } from "react";
import { useLocation, Link } from "react-router-dom";
import { PRODUCTS } from "../constants";
import { Category } from "../types";
import { ProductCard } from "../components/ProductCard";
import { ChevronLeft, Filter } from "lucide-react";

export const CategoryList: React.FC = () => {
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);
  const filterCategory = queryParams.get("filter") as Category | null;
  const searchTerm = queryParams.get("search");

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    if (filterCategory) {
      result = result.filter((p) => p.category === filterCategory);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term)
      );
    }

    return result;
  }, [filterCategory, searchTerm]);

  return (
    <div className="pb-24 pt-4">
      {/* Header */}
      <div className="px-4 mb-6 sticky top-0 bg-gray-50 z-10 py-2 border-b border-gray-200/50 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <Link to="/" className="p-2 -ml-2 text-gray-600">
            <ChevronLeft size={24} />
          </Link>
          <h1 className="text-xl font-bold text-gray-800">
            {filterCategory
              ? filterCategory
              : searchTerm
              ? `Buscar: ${searchTerm}`
              : "Productos"}
          </h1>
        </div>

        {/* Chips for categories */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-4 pb-2">
          <Link
            to="/categories"
            className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-medium border ${
              !filterCategory && !searchTerm
                ? "bg-dark text-white border-dark"
                : "bg-white text-gray-600 border-gray-200"
            }`}
          >
            Todos
          </Link>
          {Object.values(Category).map((cat) => (
            <Link
              key={cat}
              to={`/categories?filter=${cat}`}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-medium border ${
                filterCategory === cat
                  ? "bg-dark text-white border-dark"
                  : "bg-white text-gray-600 border-gray-200"
              }`}
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="px-4">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <Filter className="mx-auto mb-2 opacity-50" size={32} />
            <p>No se encontraron productos.</p>
            <Link to="/categories" className="text-primary text-sm mt-2 block">
              Ver todos
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
