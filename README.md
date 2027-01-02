# Partner Profile — Curiosity with a Purpose

A responsive editorial profile of Aima by Utkrisht S. for The Stanford Daily Winter Tech Bootcamp, Homework 2.

## Preview

Download this repository as a ZIP using **Code → Download ZIP**, extract it, and open `index.html` in a browser. The site uses the linked external stylesheet and image files when they are available. It also includes an offline fallback, so opening only `index.html` still displays the full design and both illustrations.

## Files

- `index.html`: semantic article HTML and offline fallback
- `style.css`: external stylesheet with typography, layout, colors, spacing, and responsive rules
- `healthcare-technology.jpg`: original healthcare technology illustration
- `digital-health.webp`: additional supplied healthcare illustration

## Homework 2 requirements

- External stylesheet linked in the document head
- Multiple colors and an explicit font family
- Margin, padding and border in both `.quote` and `.side-card`
- Class selector `.quote` and ID selector `#headline`
- Styled blockquotes, accessible links, and responsive mobile layout

AI assisted with the website's code and wording about 30 percent help is done by AI


## Homework 3 — Interactivity and responsive design

- `index.html`: the original profile now includes a quiz, links to five recent headlines from The Stanford Daily, and a link to the personal-site draft.
- `script.js`: vanilla JavaScript event listeners, quiz feedback, live headline fetch and refresh, and error handling.
- `style.css`: responsive controls and About-page layout, including an explicit `@media (max-width: 600px)` rule.
- `about.html`: first draft of the Home/About page and a plan for the Student Opportunity Finder final project.

### How to preview

Open `index.html` or visit the [GitHub Pages website](https://utkrishtsinghh213.github.io/my-website/). Try an incorrect quiz answer and then the correct answer (hackathons). Click Refresh headlines. On About, expand the learning details. Use your browser's mobile view to check the 600px breakpoint. The headline feed needs an internet connection and the Daily's public API to be available.

### AI assistance

The Homework 3 implementation was substantially generated and edited with ChatGPT, using the existing partner profile and Utkrisht's personal-site proposal as the starting point. The Homework 2 AI assistance note above refers to that earlier assignment.


### Homework 3 grading checklist

| Requirement | Evidence in this repository |
| --- | --- |
| JavaScript linked and working (2 pts) | Both pages load the shared script.js before the closing body tag. |
| Event listener changes the page (3 pts) | Three-question quiz with answer feedback, progress, next and restart; headlines refresh; About disclosure. |
| Responsive design (3 pts) | Viewport meta tags and a 600px CSS breakpoint; stacked controls and a one-column About layout. |
| Uploaded with clear commits (2 pts) | Changes are committed to main in descriptive, separate commits. |

### Interactive checks

- On the partner profile, enter a wrong answer, then solve the three questions. Confirm the progress and completion message, and restart to return to the first question.
- Refresh the news: the page fetches five headline links from The Daily, displays the latest refresh time, and handles failures gracefully without copying article text.
- The chart is a dated, zero-based snapshot of five story URL dates and includes every intervening date. It is a native HTML chart, not a published Datawrapper embed. The live headlines fulfill the headlines-or-chart requirement.
- Visit the [personal-site first draft](https://utkrishtsinghh213.github.io/my-website/about.html). Expand and collapse the learning details and view the planned project pages.
- Open the [responsive preview](https://utkrishtsinghh213.github.io/my-website/responsive-test.html), select each page, and check widths from 320px to 1024px. The preview reports horizontal overflow and whether the 600px media rule is active. It is a browser-based check, not a physical phone test.
