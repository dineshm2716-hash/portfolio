# Dinesh M — Portfolio

React + Vite + Lucide React.

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Where to edit things

- All text (skills, projects, education, links): `src/data/content.js`
- Colours, spacing, fonts: CSS variables at the top of `src/index.css`
- Photo: `public/profile.jpeg` · Resume: `public/Dinesh_M_Resume.pdf`

## Adding real project links

Each project in `src/data/content.js` has `github` and `demo` fields. Put the
repository / live URL there and the matching button appears with the right link.
Until then, the GitHub button points to your GitHub profile and no Live Demo
button is shown.

## Contact form

The form opens the visitor's email app with the message pre-filled (mailto).
To receive messages directly, swap `handleSubmit` in
`src/components/Contact.jsx` for a service such as Formspree or EmailJS.

## Deploy

`npm run build`, then upload `dist/` to Netlify, Vercel or GitHub Pages.
