const quoteTag = document.querySelector('#quote');
const authorTag = document.querySelector('#author');
const randomBtn = document.querySelector('#random-img');

let loading = false;

const getQuote = async () => {
  if (loading) return;
  loading = true;

  try {
    const response = await fetch('https://api.animechan.io/v1/quotes/random');
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);

    const { data } = await response.json();
    quoteTag.textContent = `\u201C${data.content}\u201D`;
    authorTag.textContent = `\u2014 ${data.character.name}`;
  } catch (err) {
    console.error(err);
    quoteTag.textContent = 'Could not load a quote. Try again later.';
    authorTag.textContent = '';
  } finally {
    loading = false;
  }
};

getQuote();
randomBtn.addEventListener('click', getQuote);
