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

<!-- Sections 4-6 of README.md. Sections 1-3 are written by the teammate who owns the "Fixes" part. Paste this text after them. -->

## 4. How to run the project on a new computer

You need: [Node.js](https://nodejs.org/) (version 18 or newer), [PostgreSQL](https://www.postgresql.org/download/) (version 14 or newer) and Git.

1. **Install the programs.** Install Node.js and PostgreSQL with the default settings. During the PostgreSQL installation you set a password for the user `postgres`. Remember it: you need it in step 5. Check that the tools work:
   ```
   node -v
   psql --version
   ```
   On Windows, if `psql` is not found, add the `bin` folder of PostgreSQL (for example `C:\Program Files\PostgreSQL\16\bin`) to `PATH`, or use the program "SQL Shell (psql)".

2. **Get the code.**
   ```
   git clone <repository-url>
   cd <repository-folder>
   ```

3. **Create the database `levelup`.**
   ```
   psql -U postgres -c "CREATE DATABASE levelup;"
   ```

4. **Create the tables and fill them with news.** Run the files in this order:
   ```
   psql -U postgres -d levelup -f schema.sql
   psql -U postgres -d levelup -f seed.sql
   ```
   `schema.sql` can be run again at any time. It deletes the old tables and creates new empty ones, so run `seed.sql` after it. The result must be 12 news rows:
   ```
   psql -U postgres -d levelup -c "SELECT count(*) FROM news;"
   ```

5. **Create the `.env` file.** Copy `.env.example` to `.env` and write your own PostgreSQL password and the database name `levelup` in it.
   ```
   cp .env.example .env
   ```
   On Windows (Command Prompt): `copy .env.example .env`. The file `.env` is in `.gitignore` and is never committed.

6. **Install the packages and start the server.**
   ```
   npm install
   npm start
   ```

7. **Open the website:** http://localhost:3000

If something goes wrong:

| Problem | What to check |
|---|---|
| `password authentication failed` | the password in `.env` is not the password of the `postgres` user |
| `database "levelup" does not exist` | step 3 was skipped |
| `relation "news" does not exist` | step 4 was skipped |
| `EADDRINUSE` | port 3000 is already used by another program |

## 5. API

All routes start with `/api`. Data is sent and received as JSON. A wrong request gets a short message like `{ "error": "Title is required" }`.

| Method | Route | What it does | Success | Errors |
|---|---|---|---|---|
| GET | `/api/news` | returns all news as an array | 200 | 500 |
| POST | `/api/news` | adds a news item (`title`, `category`, `date`, `text`, `image`) | 201 | 400, 500 |
| DELETE | `/api/news/:id` | deletes the news item with this id | 204 | 404, 500 |
| GET | `/api/registrations` | returns all registrations, newest first | 200 | 500 |
| POST | `/api/registrations` | saves a new registration (`username`, `email`, `age`, `about`) | 201 | 400, 500 |

Rules of `POST /api/registrations` (they are the same as in the browser):

| Field | Rule |
|---|---|
| `username` | text, 3 to 50 characters (spaces at the start and the end are cut off) |
| `email` | has `@` and a `.` after it, at most 100 characters |
| `age` | whole number from 16 to 120 |
| `about` | optional, at most 300 characters |

A password is not accepted and not stored. If the browser sends one, the server ignores it.

Example:
```
curl -X POST http://localhost:3000/api/registrations \
  -H "Content-Type: application/json" \
  -d '{"username":"Artur","email":"artur@mail.kz","age":19,"about":"I like horror games"}'
```
Answer (201): `{ "id": 1, "username": "Artur", "email": "artur@mail.kz", "age": 19, "about": "I like horror games", "created_at": "2026-12-12T10:00:00.000Z" }`

All SQL queries use placeholders (`$1`, `$2`), so text from the visitor is never glued into a query.

## 6. Database

The database is PostgreSQL, the database name is `levelup`. The tables are created by `schema.sql`, the starting news are added by `seed.sql`.

**Table `news`**

| Field | Type | Rule |
|---|---|---|
| `id` | SERIAL | primary key |
| `title` | VARCHAR | not null |
| `category` | VARCHAR | not null |
| `published_at` | DATE | not null |
| `text` | TEXT | not null |
| `image` | VARCHAR | path to the picture, for example `images/news-1.jpg` |
| `alt` | VARCHAR | alternative text of the picture |

**Table `registrations`**

| Field | Type | Rule |
|---|---|---|
| `id` | SERIAL | primary key |
| `username` | VARCHAR(50) | not null, at least 3 characters (`CHECK`) |
| `email` | VARCHAR(100) | not null |
| `age` | INTEGER | not null, at least 16 (`CHECK`) |
| `about` | TEXT | optional |
| `created_at` | TIMESTAMP | filled by the database (`DEFAULT NOW()`) |

**Data stays after a restart.** The data is stored in PostgreSQL, not in the server memory. To check it: send a registration, stop the server (`Ctrl+C`), run `npm start` again and open `GET /api/registrations`. The registration is still there. Only running `schema.sql` again deletes the data.

