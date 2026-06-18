

# Mostahsela

> A modular Persian web application for Abjad letter processing based on Jafr-inspired phonetic extraction patterns.

---

## Introduction

**Mostahsela** is a modular web application designed for processing letter sequences using Abjad order, custom circles, phonetic validation tests, and letter extraction patterns.

The project is built with a focus on clean architecture, offline execution, extensibility, and comprehensive documentation. It runs entirely in the browser without requiring a server, database, or user account.

---

## Current Version

**Current Version:** `v0.2.0`
**Status:** Active Development
**Type:** Offline Web App / GitHub Pages Ready

---

## Core Features

* Persian/Abjad letter sequence processing
* Fully browser-based execution
* Multi-page interface
* Step-by-step reporting
* Local result history storage
* Notes for individual results
* Copy final result
* Copy complete report
* Phonetic table visualization
* Dark theme with Jafr-inspired visual identity
* Fully modular ES Modules architecture

---

## Supported Patterns

| Pattern               | Description                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------- |
| **Abjad Ascension**   | A rejected letter moves one step forward in the Abjad sequence until accepted               |
| **Abjad Descension**  | A rejected letter moves one step backward in the Abjad sequence                             |
| **Circle Ascension**  | Forward movement within a user-defined circle                                               |
| **Circle Descension** | Backward movement within a user-defined circle                                              |
| **Deletion**          | A rejected letter is removed from the extraction sequence                                   |
| **Queue**             | A rejected letter remains in a waiting queue and is tested again after the sequence changes |

---

## Validation Tests

| Test                       | Purpose                                                                                      |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| **Phonetic Contradiction** | Checks whether a new letter conflicts with the last N letters of the extraction sequence     |
| **Phonetic Similarity**    | Checks whether a phonetic equivalent exists within the last N letters                        |
| **Repetition**             | Checks whether the letter is repeated within the last N letters                              |
| **Haqq Exception**         | The adjacency of `(ه/ح)` with `(ق/غ)` in the sound *Haqq* is exempt from contradiction rules |

---

## Project Structure

```txt
mostahsela/
├── index.html
├── css/
│   ├── base.css
│   └── components.css
├── src/
│   ├── app.js
│   ├── data/
│   │   └── tables.js
│   ├── engine/
│   │   ├── tests.js
│   │   └── sequence.js
│   ├── algorithms/
│   │   ├── abjad.js
│   │   ├── circle.js
│   │   ├── deletion.js
│   │   └── queue.js
│   ├── ui/
│   │   ├── renderer.js
│   │   └── navigation.js
│   └── utils/
│       ├── storage.js
│       └── helpers.js
├── docs/
│   └── ALGORITHMS.md
├── README.md
├── LICENSE
└── .gitignore
```

---

## Running Locally

Because the project uses **ES Modules**, it must be served through a local web server.

```bash
python3 -m http.server 8000
```

or:

```bash
npx serve .
```

Then open:

```txt
http://localhost:8000
```

You can also use the **Live Server** extension in VS Code.

---

## Deployment with GitHub Pages

1. Upload the project to GitHub
2. Open `Settings > Pages`
3. Select the `main` branch
4. Set the source path to `/root`
5. Your deployment URL will look like:

```txt
https://username.github.io/mostahsela/
```

---

## Development

### Adding a New Algorithm

1. Create a new file inside `src/algorithms/`
2. Export the main algorithm function
3. Import it into `src/app.js`
4. Register the new mode in the controller
5. Add the corresponding button in `index.html`

### Editing Phonetic Tables

The base phonetic tables are located at:

```txt
src/data/tables.js
```

Important note:

If letter `A` conflicts with letter `B`, it is recommended to define the reverse relationship as well to ensure consistent validation behavior.

---

## Technologies Used

* **HTML5**
* **CSS3**
* **Vanilla JavaScript**
* **ES Modules**
* **localStorage**
* **CSS Variables**
* **Google Fonts**

---

## Roadmap

### v0.3.0

* Advanced custom circle validation
* Persian/Arabic character normalization
* Downloadable text export
* Improved queue algorithm
* More detailed phonetic table documentation

### v0.4.0

* Additional extraction methods
* Advanced analysis mode
* JSON export
* History Import/Export functionality

---

## License

This project is released under the **MIT License**.

---

Built for research, experimentation, and the development of Persian letter-processing tools.

---

## Author

**Liquidson**

GitHub:
https://github.com/Liquidson

Project Page:
https://liquidson.github.io/mostahsela/

---

Built and maintained by Liquidson.
