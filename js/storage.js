const STORAGE_KEY = 'notes-app:items';

export function loadCards() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return [];
  }

  let parsed;
  try {
    parsed = JSON.parse(saved);
  } catch {
    return [];
  }

  if (!Array.isArray(parsed)) {
    return [];
  }

  return parsed.filter((card) => {
    return (
      card !== null &&
      typeof card === 'object' &&
      typeof card.id === 'string' &&
      typeof card.title === 'string' &&
      typeof card.date === 'string'
    );
  });
}

export function saveCards(cards) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
    return true;
  } catch {
    return false;
  }
}