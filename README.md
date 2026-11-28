# React Food Recipe

A small React app for finding recipes. Type an ingredient or dish (it starts with "chicken"),
press **Search**, and it lists matching recipes with a photo and calorie count. The recipes come
from the [Edamam Recipe Search API](https://developer.edamam.com/edamam-recipe-api).

Live demo: <https://recipe-book-mhkbgd.web.app>

## Tech stack

- [React 16](https://react.dev/) with hooks (`useState`, `useEffect`), bootstrapped with Create React App
- [Edamam Recipe Search API v2](https://developer.edamam.com/edamam-docs-recipe-api) via `fetch`
- [Firebase Hosting](https://firebase.google.com/docs/hosting) for deployment

## Project structure

```
src/
├── App.js      Search form, API call, list of results
├── recipe.js   One recipe card (title, calories, image)
└── App.css     Styles
```

## Running locally

You need [Node.js](https://nodejs.org/) and a free Edamam API key.

1. **Get API keys.** Sign up at <https://developer.edamam.com/>, create an application for the
   *Recipe Search API*, and copy its **Application ID** and **Application Key**.

2. **Install and configure.**

   ```bash
   git clone https://github.com/mhkbgd/ReactFoodRecipe.git
   cd ReactFoodRecipe
   npm install
   cp .env.example .env
   ```

   Open `.env` and fill in your keys:

   ```
   REACT_APP_EDAMAM_APP_ID=your_app_id
   REACT_APP_EDAMAM_APP_KEY=your_app_key
   ```

3. **Start the app.**

   ```bash
   npm start
   ```

   It opens at <http://localhost:3000>. If the keys are missing, the page tells you so.

### Node version

This project uses `react-scripts` 3.4, which was made for Node 12 to 16. The easiest option is
Node 16 (there is an `.nvmrc`, so `nvm use` picks it up).

On Node 17 or newer, `npm start` and `npm run build` stop with
`error:0308010C:digital envelope routines::unsupported`. Allow the older OpenSSL algorithms
and it works:

```bash
# macOS / Linux
NODE_OPTIONS=--openssl-legacy-provider npm start

# Windows (PowerShell)
$env:NODE_OPTIONS="--openssl-legacy-provider"; npm start
```

## Available scripts

| Command | What it does |
| --- | --- |
| `npm start` | Runs the dev server with hot reload on port 3000 |
| `npm run build` | Makes an optimized production build in `build/` |
| `npm test` | Runs the tests |

## Deploying

```bash
npm run build          # .env must be present: the keys are baked into the build
npx firebase-tools login
npx firebase-tools deploy --only hosting
```

Note that `REACT_APP_*` values end up in the JavaScript that the browser downloads, so anyone
can read them. That's fine for a free demo key, but don't use a paid key this way.
