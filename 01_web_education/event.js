document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.age-section');

  sections.forEach((section) => {
    const btn = section.querySelector('.age_btn');
    const img = btn ? btn.querySelector('img') : null;
    const cardsContainer = section.querySelector('.cards') || section.querySelector('.grid');

    if (!btn || !img || !cardsContainer) return;

    btn.addEventListener('click', () => {
      const isHidden = cardsContainer.classList.toggle('hidden');

      if (isHidden) {
        img.src = 'img/plus-button.svg';
        img.alt = 'Развернуть';
      } else {
        img.src = 'img/minus-button.svg';
        img.alt = 'Свернуть';
      }
    });
  });
});


const emojis = {
'изучила' : '🧠',
'отличница' : '⭐',
'переехала' : '🚆',
'грант' : '🎓',
'английском языке' : '🌍',
'вышла замуж' : '💍',
'колокольчиком' : '🔔',
'самостоятельно' : '💪',
'сдала творческие экзамены' : '🎨',
'первую работу' : '💼',
'опору внутри': '🌱',
'первые шаги' : '👣'
};

document.querySelectorAll('.card_text span').forEach((span) => {
  const text = span.textContent;
  const words = text.trim();
  const emoji = emojis [words];

if (!emoji) return;

span.addEventListener ('mouseenter' , () => {
  span.textContent = text + ' ' + emoji;
 })
  span.addEventListener ('mouseleave', () => {
    span.textContent = text
  })

})

console.log(window)
