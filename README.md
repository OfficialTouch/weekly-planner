# Weekly Planner

A calm weekly planner: a task list, a reading plan, and a week that builds itself from both. Plain HTML/JS, no build step, no account.

**Live site:** https://officialtouch.github.io/weekly-planner/

## Use it
- Open the live site, or download the repo and open `index.html` in a browser.
- Everything you change is saved in your own browser (localStorage). Nothing is sent anywhere.
- **Reset all to demo data** (under *Routines & free time* on the Weekly Plan tab) erases your browser's copy and reloads the demo.

## Files
| File | What to edit |
|---|---|
| `data.js` | The demo data: tasks, books, routines, free time, scoring. One task or book per line. Delete a line to remove it. |
| `index.html` | Layout, styles and app logic. |

When `data.js` changes, browsers that already opened the site reload the changed section on their next visit. That replaces their edits to that section.
