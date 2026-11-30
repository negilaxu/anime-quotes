# Anime Quotes

A lightweight anime quote viewer that serves a new quote and character attribution each time you use the random Image.

## Features

- Loads a random quote from the Animechan API.
- Changes the background color when a new quote loads.
- Scales long quotes to fit the page.
- Shows an error message if a request fails.

## Run locally

Open the project with a local static server, such as the VS Code Live Server extension, then visit `index.html`. No build step or package installation is required.

## API usage

> [!WARNING]
> Animechan's free tier currently allows about **100 requests per day per IP**. The app makes one API request on page load and another each time the random image clicked, so repeated use can exhaust the daily quota. If the limit is reached, quotes will not load until the quota resets.

## Credits

Quotes provided by [Animechan](https://animechan.io).
