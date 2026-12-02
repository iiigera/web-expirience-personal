document.addEventListener('DOMContentLoaded', function () {
  const sections = document.querySelectorAll('.age-section');

  sections.forEach(function (section) {
    const btn = section.querySelector('.age_btn');
    const img = btn ? btn.querySelector('img') : null;
    const cardsContainer = section.querySelector('.cards') || section.querySelector('.grid');

    btn.addEventListener('click', function () {
      const isHidden = cardsContainer.classList.toggle('hidden');

     /* if (isHidden) {
       img.src = 'img/plus-button.svg';}
       else {
       img.src = 'img/minus-button.svg';} */

      img.src = (isHidden)?'img/plus-button.svg':'img/minus-button.svg';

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
const pic = document.querySelector('.intro_img img');
const gifs = ['img/intro_img.svg','img/intro_gif_1.gif', 'img/intro_gif_2.gif', 'img/intro_gif_3.gif', 'img/intro_gif_4.gif']
let index = 0;
const borders = ['none', '50px solid red', '50px solid blue', '50px solid green', '50px solid orange']
const widths = ['', '300px', '300px', '300px', '300px']
const heights = ['', '300px', '300px', '300px', '300px']

pic.addEventListener ('click', function () { 
  index = index + 1;
  if (index === gifs.length) {
    index = 0;
  }   
   pic.src = gifs [index];
   pic.style.border = borders [index];
   pic.style.width = widths [index];
   pic.style.height = heights [index];
})

