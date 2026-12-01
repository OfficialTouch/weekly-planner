/* Demo data. Edit or delete lines here to change what every visitor starts with.
   Delete a task: remove its whole { ... }, line (one task per line).
   After you change this file, browsers that already opened the site reload the changed section on their next visit. */
window.DATA = {
"planner/tasks": {list: [
  {id:"t1", title:"Study interview questions", cat:"Personal", priority:"High", due:"2026-12-04", hours:4, days:[4,5], status:"In progress"},
  {id:"t2", title:"Trade Log: approved roadmap items", cat:"Projects", priority:"High", due:"", hours:3, days:[1,3,7], status:"In progress"},
  {id:"t3", title:"Roblox collab: plan next steps", cat:"Projects", priority:"High", due:"", hours:4.5, days:[2,4,6], status:"In progress"},
  {id:"t4", title:"Learn Khmer app: keep building", cat:"Learning", priority:"Medium", due:"", hours:1, days:[2,7], status:"In progress"},
  {id:"t6", title:"Gold research paper", cat:"Trading", priority:"Medium", due:"", hours:2, days:[], status:"Done"},
  {id:"t7", title:"Sniper entry research", cat:"Trading", priority:"Medium", due:"", hours:1.5, days:[], status:"To do"},
  {id:"t8", title:"Obsidian vault: move Trading + Roblox notes", cat:"Projects", priority:"Medium", due:"", hours:1, days:[7], status:"In progress"},
  {id:"t9", title:"Discord bot: Kirisame+", cat:"Projects", priority:"Medium", due:"", hours:1.5, days:[6], status:"Done"},
  {id:"t10", title:"Pro Tools vocal template", cat:"Personal", priority:"Medium", due:"", hours:1, days:[6], status:"Done"},
  {id:"t11", title:"Get Chip War on Audible", cat:"Reading", priority:"Medium", due:"", hours:0.25, days:[], status:"To do"},
  {id:"t12", title:"Learn piano", cat:"Learning", priority:"Medium", due:"", hours:1, days:[], status:"To do"},
  {id:"t13", title:"Aesthetics Blueprint Word doc", cat:"Personal", priority:"Low", due:"", hours:1, days:[6], status:"To do"},
  {id:"t15", title:"My Budget app", cat:"Projects", priority:"Low", due:"", hours:1, days:[6], status:"Done"},
  {id:"t16", title:"Learn Mandarin", cat:"Learning", priority:"Low", due:"", hours:1, days:[], status:"To do"},
  {id:"t18", title:"Fix car sensor", cat:"Personal", priority:"Low", due:"2026-11-30", hours:1, days:[6], status:"To do"},
]},

"planner/books": {start:"2026-11-30", time:"21:30", list: [
  {id:"b1", title:"The Cartoon Introduction to Economics", author:"Klein & Bauman", pages:200, ppn:40, status:"Reading", audio:false, note:"Basics first: inflation, rates, the Fed, GDP. Fast read."},
  {id:"xaodm3k", title:"Global Macro Trading", author:"Greg Gliner", pages:335, ppn:25, status:"Reading", audio:false, note:"The hub book: how pros link the Fed, data, bonds, FX and commodities to price. Read first: Ch 2 (process, sizing, taking losses), Ch 11 (central banks), Ch 12 (data releases). These feed my pre-market and event previews. Then Ch 4 + 8 + 9 (how markets connect, equities, rates). Ch 3 + 6 help the Trade Log bot. Skim 7 + 10 (FX, commodities; Ch 10 metals for GC)."},
  {id:"b2", title:"The Dow Theory", author:"Robert Rhea", pages:110, ppn:20, status:"Not started", audio:false, note:"Short. Roots of the trend and Break of Structure ideas you already trade."},
  {id:"b3", title:"The Strategic Bond Investor", author:"Anthony Crescenzi", pages:496, ppn:20, status:"Not started", audio:false, note:"Read the Fed, economic data and yield curve chapters closely; skim bond types. Why yields move NQ."},
  {id:"b4", title:"Misbehaving", author:"Richard H. Thaler", pages:360, ppn:25, status:"Not started", audio:false, note:"Loss aversion, FOMO, crowd mistakes. Ties to your mindset journaling."},
  {id:"b5", title:"Non-Consensus Investing", author:"Rupal Bhansali", pages:230, ppn:20, status:"Not started", audio:false, note:"Being right when the crowd is wrong. Pairs with your 'priced in?' checks."},
  {id:"b6", title:"Business Adventures", author:"John Brooks", pages:400, ppn:30, status:"Not started", audio:false, note:"Lighter classic business stories. A break after the heavy ones."},
  {id:"b7", title:"Lucky Child", author:"Loung Ung", pages:270, ppn:35, status:"Not started", audio:false, note:"Memoir, not part of the trading track. Sequel to First They Killed My Father."},
  {id:"b8", title:"Chip War", author:"Chris Miller", pages:1, ppn:1, status:"Not started", audio:true, note:"Audible, on your commute at 7:15 AM and 5 PM. Chips are a big part of NQ."},
]},

"planner/settings": {
  routines: [
    {id:"gym", title:"Gym / run", days:[1,2,3,4,5], time:"20:00", mins:60},
    {id:"pre", title:"Pre-market check-in", days:[1,2,3,4,5], time:"06:30", mins:40},
    {id:"work", title:"Work + NQ session", days:[1,2,3,4,5], time:"08:00", mins:540},
    {id:"khmer", title:"Khmer lesson (lunch)", days:[1,2,3,4,5], time:"12:00", mins:15},
    {id:"jrnl", title:"Journal + paste trades", days:[1,2,3,4,5], time:"17:45", mins:30},
    {id:"news", title:"Evening news + wrap up", days:[1,2,3,4,7], time:"21:00", mins:30},
    {id:"lrun", title:"Gym / long run", days:[6], time:"08:30", mins:90},
    {id:"prep", title:"Meal prep", days:[7], time:"08:30", mins:90},
    {id:"rev", title:"Weekly review", days:[7], time:"16:00", mins:60},
    {id:"plan", title:"Plan the week", days:[7], time:"17:00", mins:45},
  ],
  free: {1:"19:00-21:00", 2:"19:00-21:00", 3:"19:00-21:00", 4:"19:00-21:00", 5:"19:00-20:00", 6:"10:00-13:00, 14:00-18:00", 7:"10:00-13:00, 14:00-16:00, 20:00-21:00"},
  weights: {High:30, Medium:20, Low:10, due3:25, dueWeek:15, overdue:40, prog:5},
},
};
