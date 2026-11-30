const quoteTag = document.querySelector('h1');
const authorTag = document.querySelector('p');
const randomTag = document.querySelector('footer img');
let data = [];

const getQuote = async () => {
  const response = await fetch('https://api.animechan.io/v1/quotes/random');
  const jsonData = await response.json();
  data = [jsonData.data];

  const randomNumber = Math.floor(Math.random() * data.length);
  const randomQuote = data[randomNumber];

  quoteTag.textContent = randomQuote.content;
  authorTag.textContent = randomQuote.character.name;
};

getQuote();

randomTag.addEventListener('click', () => {
  getQuote();
});
