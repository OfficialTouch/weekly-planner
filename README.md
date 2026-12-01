# Weekly Planner

A calm weekly planner with three tabs: a **Task List**, a **Reading Plan**, and a **Weekly Plan** that builds itself from the other two. Plain HTML/JS, no build step, no account, no AI.

**Live site:** https://officialtouch.github.io/weekly-planner/

## Get started
1. Open the live site, or download the repo (**Code → Download ZIP**) and open `index.html` in a browser.
2. The planner opens with demo data. Change it to fit your week, or press **Reset all to demo data** to start over.
3. Your changes save automatically in your own browser. Nothing is sent anywhere, and other people's copies are separate from yours.

## How it works

### 1. Task List
- Each task has a category, priority (High/Medium/Low), due date, hours needed, preferred days and status.
- Tasks are sorted by a **score**: priority points, plus extra points when the task is due within 3 days, due within a week, overdue or in progress. You can change the points under *Routines & free time → Score*.
- Rows due within 3 days are highlighted.
- Check a task off, or set its status to Done, and it moves into the collapsed **Finished tasks** section at the bottom.

### 2. Reading Plan
- Books are read in order, one after another, starting from the **Start date**.
- Each book's **Pages ÷ Per night** gives how many nights it takes, so each book gets a start and end date automatically. Change pages, pages per night or the start date and every date moves.
- Tonight's pages appear at the top and on the Weekly Plan at your **Reading time**.
- Mark a book **Done** and the next one moves up. **Paused** books and **audiobooks** are left out of the nightly schedule.
- Use ↑ ↓ to change the reading order.

### 3. Weekly Plan
The week is built in this order:
1. **Routines** go in first (work, gym, journal…), on the days and times you set under *Routines & free time*. A short routine inside a longer one, like lunch inside work, splits the longer one.
2. **Reading** goes in each night from the Reading Plan.
3. **Tasks** fill your **free time windows** (e.g. `19:00-21:00, 10:00-13:00`), highest score first. Each task goes on its preferred days (any day if none are picked), before its due date, in blocks of up to 90 minutes until its hours are used.
4. Tasks that don't fit are listed under "Not fully scheduled". Add free time or lower their hours.

On the plan:
- Check items off to track the week. This doesn't change the Task List.
- Click any item to move, rename, resize or remove it. **Your edits are kept** when you press **↻ Rebuild week**.
- **Reset this week** drops your edits and rebuilds from scratch.
- Use ‹ › to look at other weeks. On phones, tap a day in the strip to see it. **Hide routines** shows only tasks and reading.

## Change the demo data
All demo data is in **`data.js`**: tasks, books, routines, free time and score points.
- One task or book per line. **Delete a line to remove it**, or edit the text in quotes.
- To edit on GitHub: open `data.js`, tap the ✏️ pencil, make the change, then **Commit changes**. The live site updates in about a minute.
- Browsers that already opened the site pick up the changed section of `data.js` on their next visit. That replaces their own edits to that section.

| Field | Meaning |
|---|---|
| `days` | Days of the week as numbers: 1 = Mon … 7 = Sun |
| `due` | `YYYY-MM-DD`, or `""` for none |
| `hours` | Total time the task needs this week |
| `status` | `To do`, `In progress` or `Done` |
| `pages`, `ppn` | Book length and pages per night |
| `free` | Free time per day number, 24-hour times, comma between windows |

## Files
| File | What's in it |
|---|---|
| `index.html` | Layout, styles and all app logic |
| `data.js` | Demo data |
