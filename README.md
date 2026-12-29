# Janith Wijethunga - Portfolio

My personal portfolio website. It shows my work experience, skills, education and projects, and has a contact form and an AI chat assistant that answers questions about me.

**Live site:** [janithwijethunga.me](https://janithwijethunga.me/)

![Home page](screenshots/home.jpg)

## Features

- Scroll animations, with a simpler layout on phones
- Work experience timeline
- Featured projects, with a details page for each project
- Contact form that sends messages through Formspree
- AI chat assistant that uses a Cloudflare Worker and the Groq API, so the API key stays out of the browser
- CV download

## Screenshots

| Work experience | Featured projects |
| --- | --- |
| ![Work experience timeline](screenshots/experience.jpg) | ![Featured projects](screenshots/projects.jpg) |

## Built with

- **Frontend:** React 19, Vite 7, Tailwind CSS, React Router
- **Animation:** GSAP ScrollTrigger, Framer Motion, Motion, Lenis
- **Services:** Cloudflare Workers, Groq API, Formspree, Cloudinary

## Run it on your computer

You need [Node.js](https://nodejs.org/) 20.19 or newer (or 22.12 or newer).

```bash
git clone https://github.com/janithwijethunga/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open <http://localhost:5173>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site on your computer |
| `npm run host` | Also lets phones on the same Wi-Fi open it |
| `npm run build` | Makes the final version in `dist/` |
| `npm run preview` | Shows the final version before you deploy |
| `npm run lint` | Checks the code for problems |

## Folders

```text
public/          CV and static files
screenshots/     Pictures used in this README
src/
  Components/    Shared parts, such as the menu, cards and chat
  data/          Text and links for projects, skills and education
  layouts/       Page layout
  Pages/         Home page and project details page
  sections/      Each section of the home page
  styles/        Global styles
  utils/         Small helper functions
```

To change text on the site, start in `src/data`. The work experience text is in `src/sections/ExperienceSection.jsx`.

## Contact

- Email: [janithwijethunga5@gmail.com](mailto:janithwijethunga5@gmail.com)
- LinkedIn: [linkedin.com/in/janithwijethunga](https://www.linkedin.com/in/janithwijethunga/)
