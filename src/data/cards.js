// Données des cartes de visite et cartes d'invitation
let cards = [
  {
    id: 3,
    title: 'Carte d\'Invitation Mariage',
    description: 'Carte d\'invitation élégante pour votre mariage, personnalisable avec vos couleurs et textes.',
    price: 1200,
    image: '/images/carte-invitation-mariage.svg',
    type: 'invitation',
  },
  {
    id: 4,
    title: 'Carte d\'Invitation Anniversaire',
    description: 'Carte d\'invitation festive pour anniversaires et événements, design coloré et joyeux.',
    price: 900,
    image: '/images/carte-invitation-anniversaire.svg',
    type: 'invitation',
  },
  {
    id: 1,
    title: 'Carte de Visite Personnalisée',
    description: 'Carte de visite entièrement personnalisable selon vos besoins, parfaite pour les entreprises et professionnels.',
    price: 800,
    image: '/images/carte-visite-classique.svg',
    type: 'visite',
  },
];

// Fonctions pour gérer les cartes (utilisées par l'admin)
export const getCards = () => {
  const saved = localStorage.getItem('cards');
  if (saved) {
    cards = JSON.parse(saved);
  }
  return cards;
};

export const saveCards = (newCards) => {
  cards = newCards;
  localStorage.setItem('cards', JSON.stringify(cards));
};

export const addCard = (card) => {
  const newCards = [...cards, { ...card, id: Date.now() }];
  saveCards(newCards);
  return newCards;
};

export const updateCard = (id, updatedCard) => {
  const newCards = cards.map((c) =>
    c.id === id ? { ...c, ...updatedCard } : c
  );
  saveCards(newCards);
  return newCards;
};

export const deleteCard = (id) => {
  const newCards = cards.filter((c) => c.id !== id);
  saveCards(newCards);
  return newCards;
};

