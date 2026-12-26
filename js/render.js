import { cardsWrapper , emptyInfo , headerCount } from './dom.js'
import { cards } from './state.js'

function toggleEmptyState() {
  if (cardsWrapper.children.length === 0) {
    emptyInfo.style.display = 'flex';
  } else {
    emptyInfo.style.display = 'none';
  }
}

export function renderCards() {
  cardsWrapper.innerHTML = '';

  cards.forEach((card) => {
    const cardArticle = document.createElement('article');
    
    cardArticle.classList.add('notes__card');
    cardArticle.dataset.id = card.id;

    const cardTitle = document.createElement('h2');
    cardTitle.classList.add('notes__card-heading');
    cardTitle.textContent = card.title;

    const cardDate = document.createElement('span');
    cardDate.classList.add('notes__card-date');
    cardDate.textContent = card.date;

    const btnWrapper = document.createElement('div');
    btnWrapper.classList.add('notes__card-btn-wrapper');

    const btnEdit = document.createElement('button');
    btnEdit.classList.add('notes__btn-edit');
    btnEdit.setAttribute('type', 'button');
    btnEdit.textContent = 'Изменить';

    const btnDelete = document.createElement('button');
    btnDelete.classList.add('notes__btn-delete');
    btnDelete.setAttribute('type', 'button');
    btnDelete.textContent = 'Удалить';

    btnWrapper.append(btnEdit, btnDelete);
    cardArticle.append(cardTitle, cardDate, btnWrapper);
    cardsWrapper.append(cardArticle);
  });
  headerCount.textContent = `Всего: ${cards.length}`
  toggleEmptyState();
}