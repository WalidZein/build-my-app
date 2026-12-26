# Dream it

The goal is one plan you both understand the same way.

## 1. Research

Start from what they wrote. Work out which case it is.

**An app they pay for**
- Ask for two or three screenshots of the screens they use most. They should hide private details first.
- Read its public help pages and pricing, and watch or read tutorials if you can.
- Write down what it does, step by step, in plain words. Mark what you saw and what you are guessing.
- Copy what it does for them. Do not copy its name, logo, artwork or design, and do not get past its paywall or protection.

**Their own idea**
- Look for two or three existing apps that do something similar. Note what people like and complain about.

**No idea yet**
- Ask what they pay for each month, or which small task annoys them every week. Offer three ideas that fit the answer.

## 2. Interview

One question at a time, with a recommended answer. Each answer decides the next question. Most small apps need 6 to 10 questions. Ask more only when an answer opens something you cannot safely decide. Stop when you could describe a normal day with the app and they would say "exactly".

Cover these, skipping what you already know:

1. The one thing the app must do. What do they open it for most often?
2. Who uses it: only them, or family too?
3. Which phone and computers do they have?
4. What information goes in, and how: typing, photo, a file, another service?
5. Must it do something while nobody is looking at it, such as a reminder?
6. Must it work outside the house, or without internet?
7. How private is the information?
8. What do they pay now, and when does it renew? Only if they are replacing an app.
9. What should the app be called, and what is its icon? Ask this early, because it makes the app theirs.

Everything beyond the one main thing goes on a "Next" list. Say so kindly.

## 3. Verdict

Give this before they create any account. Check facts on official pages first.

- 🟢 **Go.** A personal tool with information they own: trackers, planners, lists, calculators, dashboards.
- 🟡 **Go, with a change.** Explain the change in one sentence and what they lose. Common ones:
  - iPhone or Android app → a web app on the home screen. An App Store app costs $99 a year for an Apple developer account and needs a Mac.
  - iPhone notifications → possible on iOS 16.4 or later, after the app is on the home screen. If they matter, test them early.
  - A service with no official access → see below.
  - Business use → free Vercel and Tailscale plans are for personal use. Tell them the price before they choose.
- 🔴 **Not this one.** Taking payments, holding other people's sensitive data, medical or safety decisions, or anything that needs to break a service's protection. Offer the closest useful thing you can build.

**When a service has no official access, try in this order:**
1. An export file, or emails the service already sends.
2. Typing or photographing the information. Often this is ten seconds a day.
3. Reading the pages through their own signed-in browser. Only what they can already see, slowly. First read the service's rules. If the rules forbid it or their account could be restricted, say so plainly and let them decide. Stop at a CAPTCHA or a block. Never work around it. This suits the laptop path. It breaks when the site changes, so tell them that too.

**Check the home they chose:**

| | Old laptop | Cloud |
|---|---|---|
| Good for | Private data, large files, jobs that run all day, using their own signed-in browser | No spare laptop, sharing with people who will not install anything |
| Needs | A laptop with Windows 10 or macOS 13.5, or later, that stays plugged in and online | Free Vercel and Supabase accounts |
| Watch for | Stops when the power or internet stops | Supabase pauses a free project after about a week of low activity |

If the other home fits better, explain why in two sentences and let them choose.

## 4. Mock-ups

Make one page, `mockups.html`, with three clickable versions of the main screen, sized for a phone. Label them A, B and C. Use realistic made-up information in their language.

Make them really different: how the screen is organised, not only the colours. Ask what they like from each. Make the mix, show it, and repeat until they like it. Two rounds are usually enough.

## 5. The plan

Write `plan.html`. One page, no technical words:

- The app's name and icon, and what it does in one sentence
- A normal day with it, in three or four steps
- The approved mock-up
- **In the first version**, and **Next**
- Where it lives and what that means for them
- **My jobs:** each thing only they can do, how long it takes and why it is needed
- **The AI's jobs**, including what you could do if they allow browser control
- What it costs each month, and what could go wrong

Ask: "Is this the app you want?" Record the yes in `APP.md`. From here the page is also the progress board: tick jobs off as they are finished.
