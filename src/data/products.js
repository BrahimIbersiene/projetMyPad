// Données des produits - sera géré par l'admin plus tard
let products = [
  {
    id: 1,
    title: 'Modèle de Livre Personnalisé',
    description: 'Un modèle personnalisable selon vos besoins. Parfait pour tous types de livres.',
    price: 1500,
    image: '/images/modele-classique.svg',
  },
  {
    id: 3,
    title: 'Modèle de Livre Académique',
    description: 'Idéal pour les thèses, mémoires et documents académiques avec formatage professionnel.',
    price: 2000,
    image: '/images/modele-academique.svg',
  },
];

// Fonctions pour gérer les produits (utilisées par l'admin)
export const getProducts = () => {
  const saved = localStorage.getItem('products');
  if (saved) {
    products = JSON.parse(saved);
  }
  return products;
};

export const saveProducts = (newProducts) => {
  products = newProducts;
  localStorage.setItem('products', JSON.stringify(products));
};

export const addProduct = (product) => {
  const newProducts = [...products, { ...product, id: Date.now() }];
  saveProducts(newProducts);
  return newProducts;
};

export const updateProduct = (id, updatedProduct) => {
  const newProducts = products.map((p) =>
    p.id === id ? { ...p, ...updatedProduct } : p
  );
  saveProducts(newProducts);
  return newProducts;
};

export const deleteProduct = (id) => {
  const newProducts = products.filter((p) => p.id !== id);
  saveProducts(newProducts);
  return newProducts;
};

