import { Product, Category, StoreInfo } from "./types";
import alimento from "./assets/alimento.png";
import correa from "./assets/correa.png";
import cama from "./assets/cama.png";
import hueso from "./assets/hueso.png";
import snack from "./assets/snack.png";
import perropeq from "./assets/perropeq.png";
import gato from "./assets/gato.png";
import piedra from "./assets/piedra.png";
import rascador from "./assets/rascador.png";
import pate from "./assets/pate.png";
import plumas from "./assets/plumas.png";
import pipeta from "./assets/pipeta.png";
import collar from "./assets/collar.png";
import spray from "./assets/spray.png";
import shampoo from "./assets/shampoo.png";
// ==========================================
// CONFIGURACIÓN DE LA TIENDA
// ==========================================
export const STORE_INFO: StoreInfo = {
  // REEMPLAZAR AQUÍ CON EL NÚMERO REAL (Formato internacional sin +)
  phone: "5493855164825",
  address: "La Plata 179, Santiago del Estero",
  hours: "Lun a Sab: 9-12hs y 18-21hs",
  locationLink: "https://maps.google.com/?q=Santiago+del+Estero",
};

// ==========================================
// MODO FUTURO: BACKEND / GOOGLE SHEETS
// ==========================================
/*
  Para reemplazar este JSON estático por datos dinámicos:
  1. Google Sheets: Usar una API como 'sheetdb.io' o Apps Script para exponer un JSON.
  2. Firebase: Crear una colección 'products' y usar el SDK de Firestore.
  3. Fetch: En App.tsx, usar useEffect para cargar los datos al inicio:
     
     useEffect(() => {
       fetch('API_URL').then(res => res.json()).then(data => setProducts(data));
     }, []);
*/

// ==========================================
// CATÁLOGO MOCK (25 Productos)
// ==========================================
export const PRODUCTS: Product[] = [
  // PERROS
  {
    id: "p1",
    name: "Alimento Premium Adulto",
    category: Category.PERROS,
    price: 45000,
    image: correa,
    description:
      "Alimento balanceado completo para perros adultos de raza mediana y grande.",
    variantLabel: "Kilos",
    variants: [
      { name: "15kg", priceModifier: 45000 },
      { name: "20kg", priceModifier: 58000 },
    ],
    featured: true,
    isPromo: true,
  },
  {
    id: "p2",
    name: "Correa Extensible 5m",
    category: Category.PERROS,
    price: 12500,
    image: alimento,
    description: "Correa retráctil resistente, ideal para paseos seguros.",
    featured: false,
  },
  {
    id: "p3",
    name: "Cama Moises Talle L",
    category: Category.PERROS,
    price: 28000,
    image: cama,
    description: "Cama súper acolchada y lavable. Diseños variados.",
    featured: false,
  },
  {
    id: "p4",
    name: "Hueso de Goma Resistente",
    category: Category.PERROS,
    price: 4500,
    image: hueso,
    description: "Juguete para morder, ayuda a la limpieza dental.",
    featured: false,
  },
  {
    id: "p5",
    name: "Snacks Dentales x 7",
    category: Category.PERROS,
    price: 3200,
    image: snack,
    description: "Barritas para el cuidado oral diario.",
    featured: false,
  },
  {
    id: "p6",
    name: "Alimento Cachorros Raza P.",
    category: Category.PERROS,
    price: 18000,
    image: perropeq,
    description: "Nutrición especial para el crecimiento.",
    variantLabel: "Kilos",
    variants: [
      { name: "3kg", priceModifier: 18000 },
      { name: "7.5kg", priceModifier: 32000 },
    ],
    featured: true,
  },

  // GATOS
  {
    id: "g1",
    name: "Alimento Gatos Control Peso",
    category: Category.GATOS,
    price: 22000,
    image: gato,
    description:
      "Fórmula reducida en calorías para gatos castrados o con sobrepeso.",
    variantLabel: "Kilos",
    variants: [
      { name: "3kg", priceModifier: 22000 },
      { name: "7.5kg", priceModifier: 41000 },
    ],
    featured: true,
  },
  {
    id: "g2",
    name: "Piedras Sanitarias Aglutinantes",
    category: Category.GATOS,
    price: 4500,
    image: piedra,
    description: "Alta absorción y control de olores. Bolsa de 4kg.",
    featured: false,
  },
  {
    id: "g3",
    name: "Rascador Torre 2 Pisos",
    category: Category.GATOS,
    price: 35000,
    image: rascador,
    description: "Diversión y descanso. Incluye pompón y soga sisal.",
    featured: true,
    isNew: true,
  },
  {
    id: "g4",
    name: "Paté Selección Salmón",
    category: Category.GATOS,
    price: 1200,
    image: pate,
    description: "Alimento húmedo gourmet. Lata 85g.",
    featured: false,
  },
  {
    id: "g5",
    name: "Varita con Plumas",
    category: Category.GATOS,
    price: 2500,
    image: plumas,
    description:
      "Juguete interactivo clásico para estimular el instinto cazador.",
    featured: false,
  },

  // ANTIPULGAS (Sin claims médicos fuertes)
  {
    id: "a1",
    name: "Pipeta Protección Mensual",
    category: Category.ANTIPULGAS,
    price: 8500,
    image: pipeta,
    description: "Cuidado externo para la prevención de pulgas y garrapatas.",
    variantLabel: "Peso Mascota",
    variants: [
      { name: "2-10kg", priceModifier: 8500 },
      { name: "10-20kg", priceModifier: 9800 },
      { name: "20-40kg", priceModifier: 11500 },
    ],
    featured: true,
  },
  {
    id: "a2",
    name: "Collar Repelente Natural",
    category: Category.ANTIPULGAS,
    price: 6000,
    image: collar,
    description:
      "A base de aceites esenciales. Ayuda a mantener alejados a los insectos.",
    featured: false,
  },
  {
    id: "a3",
    name: "Spray Ambiental",
    category: Category.ANTIPULGAS,
    price: 10500,
    image: spray,
    description: "Para rociar en cuchas y alfombras. Complemento de higiene.",
    featured: false,
  },
  {
    id: "a4",
    name: "Shampoo Repelente",
    category: Category.ANTIPULGAS,
    price: 5500,
    image: shampoo,
    description: "Higiene profunda con acción preventiva.",
    featured: false,
  },

  // HIGIENE
  {
    id: "h1",
    name: "Paños Educadores x 50",
    category: Category.HIGIENE,
    price: 9000,
    image: "https://picsum.photos/seed/h1/400/400",
    description: "Súper absorbentes para cachorros o perros de interior.",
    featured: true,
  },
  {
    id: "h2",
    name: "Cepillo Cardina",
    category: Category.HIGIENE,
    price: 4200,
    image: "https://picsum.photos/seed/h2/400/400",
    description: "Elimina pelo muerto y evita nudos. Mango ergonómico.",
    featured: false,
  },
  {
    id: "h3",
    name: "Cortauñas Tipo Alicate",
    category: Category.HIGIENE,
    price: 3800,
    image: "https://picsum.photos/seed/h3/400/400",
    description: "Acero inoxidable con tope de seguridad.",
    featured: false,
  },
  {
    id: "h4",
    name: "Shampoo Pelo Blanco",
    category: Category.HIGIENE,
    price: 6200,
    image: "https://picsum.photos/seed/h4/400/400",
    description: "Resalta el color natural y da brillo.",
    featured: false,
  },

  // JUGUETES
  {
    id: "j1",
    name: "Pelota Tenis Soga",
    category: Category.JUGUETES,
    price: 3500,
    image: "https://picsum.photos/seed/j1/400/400",
    description: "Ideal para interactuar y tironear.",
    featured: false,
  },
  {
    id: "j2",
    name: "Kong Rellenable Classic",
    category: Category.JUGUETES,
    price: 15000,
    image: "https://picsum.photos/seed/j2/400/400",
    description: "Juguete de goma ultra resistente para rellenar con premios.",
    featured: true,
  },
  {
    id: "j3",
    name: "Pollo de Latex con Sonido",
    category: Category.JUGUETES,
    price: 2800,
    image: "https://picsum.photos/seed/j3/400/400",
    description: "Clásico juguete chillón para perros.",
    featured: false,
  },
  {
    id: "j4",
    name: "Tunel Plegable Gatos",
    category: Category.JUGUETES,
    price: 9500,
    image: "https://picsum.photos/seed/j4/400/400",
    description: "Diversión asegurada para esconderse y correr.",
    featured: false,
  },
  {
    id: "j5",
    name: "Frisbee Goma",
    category: Category.JUGUETES,
    price: 4000,
    image: "https://picsum.photos/seed/j5/400/400",
    description: "Flexible y seguro para los dientes.",
    featured: false,
  },
  {
    id: "j6",
    name: "Peluche con Soga",
    category: Category.JUGUETES,
    price: 6500,
    image: "https://picsum.photos/seed/j6/400/400",
    description: "Resistente, ideal para cachorros.",
    featured: false,
  },
];
