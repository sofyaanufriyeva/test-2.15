import { loadCards } from './storage.js'

export let cards = loadCards();

export function setCards(newCards) {
  cards = newCards;
}