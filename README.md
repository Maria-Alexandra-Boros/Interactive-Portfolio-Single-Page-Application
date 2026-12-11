# Interactive Portfolio (SPA)

A Single Page Application that works as an interactive portfolio. It fetches real project data from the GitHub API and will include an editable "Studies & Experience" section saved in the browser.

> **Status:** work in progress 
## Step 0 - Project Setup

- Created the project folder with `index.html`(main page), `style.css`(visual elements described) and `script.js`(the logic)
- Initialized a Git repository and made the first commit ("initial commit")
- Used the VS Code **Live Server** extension to run the page in the browser

## Step 1 - Page Structure and SPA Navigation

- Built the HTML skeleton (basic design I will redo after the logic is complete) with two sections in the same file: **Projects** and **Studies & Experience** (hoping to add an "about me" page when done with the logic)
- Navigation is handled only with JavaScript (no page reload)
- Each menu button points to its section through a `data-section` attribute
- The function `showSection(id)` hides all sections (adds the `hidden` class), shows the selected one (removes `hidden`) and marks the active button with `classList.toggle`
- A `click` event listener is attached to every navigation button

## Step 2 - Fetching Data from the GitHub API

- Created async function `loadProjects()` that requests the repository list from my GitHub
- Used `fetch` with `async/await`
- Checked `response.ok` and threw custom errors for failed requests:
  - `404` shows "User not found" 
- Parsed the response with `response.json()` and stored it in the global array `projects`
- The original array is never modified, so it can be reused later for filtering and sorting
- Wrapped the request in `try...catch`
- Errors are shown directly in the page (red text in `#message-projects`), not only in the console
- A message is shown when the connection fails (`TypeError`)
- "Loading..." is displayed while the data loads

## Error Handling Tests

- **Success:** with the correct username, the repository array appears in the console and no error is shown on the page<img width="1712" height="684" alt="Afisare_Array_Repos_User_Valid" src="https://github.com/user-attachments/assets/c6c757dc-6890-4b97-854e-6d6cece55077" />
- **Non-existent user:** with a fake username, the message "User not found" appears in red on the page<img width="1733" height="676" alt="Eroare_La_User_Invalid" src="https://github.com/user-attachments/assets/d51266cc-176f-4312-a5b3-b00a8e58854b" />


## Step 3 - Dynamic Project Cards

- Added the function `createCard(project)` that builds one card (`<article>`) for a single repository
- Each card shows:
  - The project name (`<h3>`)
  - The description (`<p>`)
  - The star count (`<p>` with the `stars` class)
- Missing descriptions (`null` from the API) are replaced with "No description" using the `||` operator
- Added the function `displayProjects(list)` that clears the container and appends one card per item
- `displayProjects` receives the list as a **parameter** instead of reading the global array, so it can be reused with filtered and sorted lists in Step 5
- Used `textContent` instead of `innerHTML`, because the data comes from an external server and `innerHTML` would interpret HTML tags (security risk)
- Cards are displayed in a responsive CSS grid (`grid-template-columns: repeat(auto-fill, minmax(260px, 1fr))`)
- Called `displayProjects(projects)` inside the `try` block, right after the JSON is parsed

## Error Handling Tests
- **Missing description:** repositories without a description display "No description" instead of "null"
  <img width="1900" height="909" alt="Captură de ecran 2026-12-10 000704" src="https://github.com/user-attachments/assets/288b5d02-b8d1-49ca-968e-abdee807d58d" />
  <img width="1902" height="909" alt="Captură de ecran 2026-12-10 000722" src="https://github.com/user-attachments/assets/0153d061-2186-41a0-aee8-50ab631f76ce" />


## Step 4 - Programming language dropdown
- Extracted the unique programming languages from the `projects` array returned by the API
- Used `map` to get the `language` field, `filter` to remove `null` values and `Set` (or `filter` + `indexOf`) to remove duplicates
- Sorted the languages alphabetically
- Generated one `<option>` element for each language with `createElement` and added it to the `#filter-language` dropdown
- Kept the default "All Languages" option from the HTML
<img width="593" height="392" alt="Captură de ecran 2026-12-10 131243" src="https://github.com/user-attachments/assets/85d123a5-642d-4c29-9e59-6ac90f807895" />

## Step 5 - Working Search and Filtering functionalities: finding and displaying repo searched by name and language (and that can sort by date)
- Attached `input` listener for the text field and `change` listeners for the dropdowns
- All three call the same function, `update()`, which reads the current values, filters, sorts and displays found data
```javascript
searchField.addEventListener("input", update);
languageFilter.addEventListener("change", update);
sortSelection.addEventListener("change", update);
```
- Combined filter: the name must match the text AND the language must match the selected one
- Search is case-insensitive (`toLowerCase`) and ignores extra spaces (`trim`) 
- Sorted by `created_at` using `sort` with a comparator on `Date` objects
- The original `projects` array is never modified: `filter` returns a new array and sorting is done on the copy array
<img width="1917" height="558" alt="Captură de ecran 2026-12-10 150320" src="https://github.com/user-attachments/assets/cf9a7be3-2add-45b9-bb94-566e46115edc" />
<img width="1915" height="551" alt="Captură de ecran 2026-12-10 150333" src="https://github.com/user-attachments/assets/5c892f70-e513-472a-9c44-cbc4246ce2cc" />
<img width="680" height="390" alt="Captură de ecran 2026-12-10 152151" src="https://github.com/user-attachments/assets/7c1475ad-91c7-41be-801f-1212024a4970" />

- Shows a "no projects found" message when nothing matches
<img width="484" height="231" alt="Captură de ecran 2026-12-10 153041" src="https://github.com/user-attachments/assets/8b5c7747-6c7c-474a-93e4-2a450b801976" />

## Step 6 - Made the Studies & Experience page functional -> you can add cards
- Added a form with three inputs (institution, period, description) to the Studies section
- The `submit` event is intercepted with `event.preventDefault()`, so the page does not reload
- Each record is stored as an object in the global `studies` array, with a unique `id` (`Date.now()`), which is used later for deletion
- The array is saved with `JSON.stringify`:
```javascript
localStorage.setItem(STORAGE_KEY, JSON.stringify(studies));
```
- If nothing was ever saved (`null`), the section starts with default values
- Cards are rendered with `createElement` and `textContent` (never `innerHTML`, because the text comes from the user)
- The new cards can be deleted from developer tools, not from the interface (for now)
  
<img width="370" height="630" alt="Captură de ecran 2026-12-10 203636" src="https://github.com/user-attachments/assets/8bf6579c-156e-4709-a8b2-79bfb2d0896d" /> <img width="350" height="750" alt="Captură de ecran 2026-12-10 203752" src="https://github.com/user-attachments/assets/adc6c001-f578-4987-9a75-76a5a243ecc5" />

## Step 7 - Delete function for Studies & Experience page
- WIP

## Lighthouse report
<img width="2346" height="752" alt="image" src="https://github.com/user-attachments/assets/293fd670-7c57-4402-9b00-56554c385ef8" />
