# Kashyap Bhesdadia: portfolio

My personal portfolio, built with React and Vite.

Live site: https://kashyapbhesdadia.github.io

## Run it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Change the content

- Text, projects and skills: `src/portfolio/data.js`
- Colours and animations: `src/portfolio/portfolio.css`
- Resume: the PDF and the picture of each page are in `public/resume`. Replace all of them together.
- Journey animation: `src/portfolio/JourneyScene.jsx`
- Coding scene at the end of the journey: `src/portfolio/CodingScene.jsx` and `coding.css`

Every push to `main` publishes the site again through GitHub Actions.

The pharmacy cards in the Experience section use made-up sample data.
