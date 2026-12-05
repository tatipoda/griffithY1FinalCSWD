# Titan Lab

[Live demo](https://tatipoda.github.io/titanLabGroupWeb/)

Titan Lab is a collaborative web development project completed by three first-year students in 2026. The main goal was to gain practical experience in teamwork, Git workflows, and task coordination while building a responsive website for a fictional gym using JavaScript and React.

![Titan Lab logo](project/public/titanLogo.png)

## Features

- Class catalogue and timetable for strength training, CrossFit, cardio, and yoga
- Trainer profiles, membership options, and frequently asked questions
- Photo gallery, contact form, and light and dark themes
- A team page with each developer's contributions

## Technologies and tools

- JavaScript
- React
- Vite
- React Router
- CSS Modules
- Splide
- EmailJS
- Git

## Run locally

These commands were verified with Node.js 24 and npm

From the repository root, run:

```bash
cd project
npm ci
npm run dev
```

Open the local URL printed by Vite.

To create and preview a production build, run these commands from `project/`:

```bash
npm run build
npm run preview
```

The production build is written to `project/dist/`.

## Offline version

Open [`project/TitanLab.html`](project/TitanLab.html) in a browser to view the bundled site without a local server. Sending messages through the contact form requires an internet connection and an active EmailJS configuration.

## Team contributions

| Developer | Contributions |
| --- | --- |
| Arkadii Redozubov | Contact, gallery, and FAQ pages, homepage styling, and responsive layouts |
| Ivan Pereverziev | Site structure, homepage, class page redesign, membership page, theme switcher, visual assets, and repository preparation for public release |
| Vladyslav Zinets | About and trainer pages, global styles, logic and styling fixes, and project concept |
