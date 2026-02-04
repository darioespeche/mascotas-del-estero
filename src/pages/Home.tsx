import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ChevronRight, Truck } from "lucide-react";
import { PRODUCTS, STORE_INFO } from "../constants";
import { Category } from "../types";
import { ProductCard } from "../components/ProductCard";
import { generateWhatsAppLink } from "../utils/format";

export const Home: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/categories?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const whatsappLink = generateWhatsAppLink(
    STORE_INFO.phone,
    "Hola! Quisiera hacer un pedido."
  );

  return (
    <div className="pb-24">
      {/* Search */}
      <div className="px-4 mt-4 mb-6">
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            placeholder="Buscar alimento, juguetes..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-gray-800 shadow-sm border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-300"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
        </form>
      </div>

      {/* WhatsApp Banner */}
      <div className="px-4 mb-8">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="block bg-green-500 rounded-xl p-4 text-white shadow-md flex items-center justify-between"
        >
          <div>
            <p className="font-bold text-lg">Pedí por WhatsApp</p>
            <p className="text-sm text-green-100">Te asesoramos y enviamos</p>
          </div>
          <div className="bg-white/20 p-2 rounded-full">
            <Truck size={24} />
          </div>
        </a>
      </div>

      {/* Categories */}
      <div className="px-4 mb-8">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-lg font-bold text-gray-800">Categorías</h2>
          <Link
            to="/categories"
            className="text-primary text-sm font-medium flex items-center"
          >
            Ver todas <ChevronRight size={16} />
          </Link>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {Object.values(Category).map((cat) => (
            <Link
              key={cat}
              to={`/categories?filter=${cat}`}
              className="flex-shrink-0 w-24 h-28 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 hover:border-primary transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                {cat.charAt(0)}
              </div>
              <span className="text-xs font-medium text-gray-600">{cat}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="px-4">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Destacados</h2>
        <div className="grid grid-cols-2 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
