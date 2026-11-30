const API_URL = 'https://api.animechan.io/v1/quotes/random';
const REQUEST_TIMEOUT_MS = 8000;
const ERROR_MESSAGE = 'Could not load a quote. Try again later.';

const QUOTE_SIZE_CLASSES = [
  { className: 'long', minLength: 100 },
  { className: 'very-long', minLength: 300 },
  { className: 'super-long', minLength: 500 },
];

const quoteTag = document.querySelector('#quote');
const authorTag = document.querySelector('#author');
const randomImg = document.querySelector('footer img');
const bodyTag = document.querySelector('body');

let isLoading = false;

const requestRandomQuote = (onSuccess, onError) => {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', API_URL);
  xhr.timeout = REQUEST_TIMEOUT_MS;

  xhr.onload = () => {
    if (xhr.status !== 200) {
      onError(new Error(`Request failed: ${xhr.status}`));
      return;
    }

    try {
      const { data } = JSON.parse(xhr.responseText);
      onSuccess(data);
    } catch (error) {
      onError(error);
    }
  };

  xhr.onerror = () => onError(new Error('Network error'));
  xhr.ontimeout = () => onError(new Error('Request timed out'));
  xhr.onloadend = () => {
    isLoading = false;
  };

  xhr.send();
};

const updateQuoteSizeClasses = text => {
  QUOTE_SIZE_CLASSES.forEach(({ className, minLength }) => {
    quoteTag.classList.toggle(className, text.length > minLength);
  });
};

const renderQuote = ({ content, character }) => {
  quoteTag.textContent = `\u201C${content}\u201D`;
  authorTag.textContent = `\u2014 ${character.name}`;
  bodyTag.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 90%)`;
  updateQuoteSizeClasses(content);
};

const renderError = () => {
  quoteTag.textContent = ERROR_MESSAGE;
  authorTag.textContent = '';
  updateQuoteSizeClasses(ERROR_MESSAGE);
};

const handleError = error => {
  console.error(error);
  renderError();
};

const showRandomQuote = () => {
  if (isLoading) return;
  isLoading = true;

  requestRandomQuote(renderQuote, handleError);
};

showRandomQuote();
randomImg.addEventListener('click', showRandomQuote);
