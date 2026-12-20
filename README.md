# LevelUp

## 1. Project name and description

**LevelUp** is a multi-page gaming portal for players aged 16+. Visitors can browse a catalog of games by genre, read game reviews, follow the latest gaming news and sign up with a registration form.

| Page | What it does |
| --- | --- |
| `index.html` | Home page: hero, trending games, genres, news preview |
| `games.html` | Game catalog with genre links and "Add to Favorites" |
| `review.html` | Game reviews |
| `news.html` | News cards loaded from the server (`GET /api/news`), search by title, filter by category, sort by date, countdown to the next release |

Every page also has a burger menu on mobile, a light/dark theme (saved in `localStorage`), a registration modal with form validation and a "back to top" button.

Built with HTML, Tailwind CSS (`js/tailwind.js`), custom CSS, vanilla JavaScript, Node.js/Express and PostgreSQL.

## 2. Team and who did what

| Team member | Role | Work |
| --- | --- | --- |
| Person 1: Руднев Ярослав| Server | Project setup, `server.js`, `db.js`, news routes (`/api/news`: GET, POST, DELETE), error handling |
| Person 2: Ляшенко Артур | Database | PostgreSQL, `schema.sql`, `seed.sql`, registration routes (`/api/registrations`), README sections 4–6 |
| Person 3: Алтай Ернур| Cards and fixes | Fixes after Midterm 1 and 2 (section 3); loading news cards from the server with `fetch("/api/news")`; "Loading…" and error messages; removed `data.js`; search by title and filter by category in `news.html` (together with sorting and the countdown); removed the unused `new form.js`; README sections 1–3 |
| Person 4: Арнай Ералы | Form, admin page, pitch | Sending the registration form to the server (`sign_in.js`), `admin.html` and `admin.js`, presentation and pitch |

## 3. Fixes

| What was wrong | What we changed | Files |
| --- | --- | --- |
| Two `<div>` elements in the "Trending Games" block were never closed (validator errors: "End tag section seen, but there were open elements", "Unclosed element div") | Added the two missing closing tags | `index.html` |
| Image file names contained spaces, so `src` was invalid HTML (validator error "Space is not allowed") | Renamed the files to `red-dead-tuberculosis2.jpg`, `elf-have-no-honor-and-beer.jpg`, `backflip-and-aura4.jpg` and updated every `src` | `images/`, `games.html`, `review.html` |
| All four genre pictures on the home page had `alt="Action"` | Wrote a correct `alt` for each picture (RPG, Action, Horror, Adventure) | `index.html` |
| Vague `alt` texts: "Hero Image", "Featured news", "News thumbnail" (twice) | Replaced them with descriptive texts that name the subject of the picture | `index.html` |
| News previews on the home page had `datetime="2025-…"` while the visible date said 2026, and month names were in lowercase ("oct", "october") | Fixed the `datetime` values to 2026 and wrote the dates as "9 Oct 2026" | `index.html` |
| The "Add to Favorites" button of Cyberpunk 2077 had `data-game="Cyberpunk 2007"`, so a wrong name was saved in `localStorage` | Corrected the value to `Cyberpunk 2077` | `games.html` |
| The "Favorites" link in the header of the games page pointed to `#favorites`, which does not exist | Link now goes to `#all-games` | `games.html` |
| `news.html` had no `<h1>` | Added one `<h1>` "Gaming News" at the top of `<main>` | `news.html` |
| "Read more" link in the featured story had `href="#"` (jumped to the top of the page) | Link now goes to `#latest-news` | `news.html` |
| The validator reported "Section lacks heading" for the featured story, because its `<h2>` was inside an `<article>` | The wrapper is now a `<div>`, and the `<article>` is labelled by its heading with `aria-labelledby` | `news.html` |
| News cards that were drawn after the theme was switched (for example after changing the sort order) stayed dark in the light theme | `news.js` sends the event `levelup:content-changed` after each render, and `common.js` repaints the new cards in the current theme | `js/news.js`, `js/common.js` |
| `new form.js` was not connected to any page and used elements and a `games` array that do not exist | Deleted the file | `public/js/new form.js` |
| News were hard-coded in `data.js` and loaded with a `<script>` tag | Removed `data.js` and the `<script src="js/data.js">` tags; the news are loaded from the server with `fetch("/api/news")` | `public/js/data.js`, `public/js/news.js`, `public/news.html`, `public/index.html` |

No `var`, `==`, `onclick` or `innerHTML` were found in the code. All pages pass the Nu HTML validator with no errors or warnings, have no errors in the Console, have no horizontal scroll at 375 px, and the burger menu and the theme toggle work on every page.
