import { textarea , errorText , noteBtn } from './dom.js'
import { cards, setCards } from './state.js'
import { saveCards } from './storage.js'
import { renderCards } from './render.js'

textarea.addEventListener('input', () => {
  textarea.classList.remove('error');
  errorText.style.display = 'none';
});

noteBtn.addEventListener('click', () => {
  const textareaValue = textarea.value.trim();

  if (textareaValue === '') {
    textarea.classList.add('error');
    errorText.textContent = 'Введите текст заметки: поле не может быть пустым';
    errorText.style.display = 'block';
    return;
  }

  const now = new Date()
    .toLocaleString('ru-RU', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
    .replace(',', '');

  const newCard = {
    id: crypto.randomUUID(),
    title: textareaValue,
    date: now,
  };

  const updatedCards = [...cards, newCard];

  if (!saveCards(updatedCards)) {
    errorText.textContent = 'Не удалось сохранить заметку';
    errorText.style.display = 'block';
    return;
  }

  setCards(updatedCards);
  renderCards();
  textarea.value = '';
});