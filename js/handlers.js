import { cards , setCards } from './state.js'
import { saveCards } from './storage.js'
import { renderCards } from './render.js'
import { cardsWrapper } from './dom.js'

function editNote(title, id) {
  cards.forEach((card) => {
    if (card.id === id) {
      card.title = title;
    }
  });
  saveCards(cards);
  renderCards();
}

cardsWrapper.addEventListener('click', (event) => {
  if (event.target.classList.contains('notes__btn-delete')) {
    const cardElement = event.target.closest('.notes__card');
    const cardId = cardElement.dataset.id;

    setCards(cards.filter((card) => card.id !== cardId));

    saveCards(cards);
    renderCards();
  }

  if (event.target.classList.contains('notes__btn-edit')) {
    const cardId = event.target.closest('.notes__card').dataset.id;
    renderCards();
    const cardElement = cardsWrapper.querySelector(`[data-id="${cardId}"]`);
    cardElement.classList.add('edit');

    const noteName = cardElement.querySelector('.notes__card-heading');
    noteName.style.display = 'none';

    const noteDate = cardElement.querySelector('.notes__card-date');
    noteDate.style.display = 'none';

    const editName = document.createElement('h2');
    editName.classList.add('notes__card-edit-heading');
    editName.textContent = 'Изменить заметку';
    cardElement.append(editName);

    const editTextarea = document.createElement('textarea');
    editTextarea.classList.add('notes__new-textarea');
    editTextarea.value = noteName.textContent;
    cardElement.append(editTextarea);

    const editError = document.createElement('p');
    editError.classList.add('notes__edit-error');
    editError.textContent = 'Введите текст заметки: поле не может быть пустым';
    editError.style.display = 'none';
    cardElement.append(editError);

    const noteBtnWrapper = cardElement.querySelector('.notes__card-btn-wrapper');
    noteBtnWrapper.style.display = 'none';

    const editBtnWrapper = document.createElement('div');
    editBtnWrapper.classList.add('notes__edit-dtn-wrapper');
    cardElement.append(editBtnWrapper);

    const saveBtn = document.createElement('button');
    saveBtn.setAttribute('type', 'button');
    saveBtn.classList.add('notes__card-save-btn');
    saveBtn.textContent = 'Сохранить';
    

    const cancelBtn = document.createElement('button');
    cancelBtn.setAttribute('type', 'button');
    cancelBtn.classList.add('notes__card-cancel-btn');
    cancelBtn.textContent = 'Отмена';

    editBtnWrapper.append(cancelBtn, saveBtn);
  }

  if (event.target.classList.contains('notes__card-save-btn')) {
    const cardElement = event.target.closest('.notes__card');
    const cardId = cardElement.dataset.id;
    const editTextarea = cardElement.querySelector('.notes__new-textarea');
    const newTitle = editTextarea.value.trim();

    if (newTitle === '') {
        editTextarea.classList.add('error');
        cardElement.querySelector('.notes__edit-error').style.display = 'block';
        return;
    }

    editNote(newTitle, cardId);
  }

  if(event.target.classList.contains('notes__card-cancel-btn')) {
    renderCards();
  }
});

cardsWrapper.addEventListener('input', (event) => {
  if (!event.target.classList.contains('notes__new-textarea')) {
    return;
  }
  event.target.classList.remove('error');
  const cardElement = event.target.closest('.notes__card');
  cardElement.querySelector('.notes__edit-error').style.display = 'none';
});