# Dream it

The goal is one plan you both understand the same way.

## 1. Research

Start from what they wrote. Work out which case it is. The prompt comes from a page with buttons, so its first words can be wrong. If it says they want to replace a subscription but describes an idea, or the other way round, follow the description, and check it in your first question.

**An app they pay for**
- Ask for two or three screenshots of the screens they use most. They should hide private details first.
- Read its public help pages and pricing, and watch or read tutorials if you can.
- Write down what it does, step by step, in plain words. Mark what you saw and what you are guessing.
- Copy what it does for them. Do not copy its name, logo, artwork or design, and do not get past its paywall or protection.

**Their own idea**
- Look for two or three existing apps that do something similar. Note what people like and complain about.

**No idea yet**
- Ask what they pay for each month, or which small task annoys them every week. Offer three ideas that fit the answer.

**Before you say no**

"There is no official way" is not the same as "it can't be done". Before you tell them that something is impossible, blocked or unreliable, at any stage:
1. **Name the job without the product.** For example, "get the video file from a link", not "use the platform's API".
2. **Look for a tool that already does it.** Search the web and GitHub for open-source programs, libraries and command-line tools, and for how similar apps do it. Use several different searches. Many jobs have a well-known one: `yt-dlp` gets videos, sound and subtitles from links on many sites, `ffmpeg` converts video and sound, Whisper turns speech into text, Tesseract reads text in pictures, Playwright uses a website like a person.
3. **Check that it is alive:** recent updates, and what its open issues say about this exact site.
4. **Try it once** with one real example, on the computer where the app will live. A site can block a cloud server and still work from a home laptop, so a failure in one place is not an answer for both. This can also be a reason to choose the laptop.
5. **Check the rules** of the service, as in the verdict below. Use these tools only for things they can already open. Do not get past a paywall, copy protection or a block.

Then answer with what you searched, what you tried and what happened. If it still fails, offer the closest thing that works.

## 2. Interview

One question at a time, with a recommended answer. Each answer decides the next question. Most small apps need 6 to 10 questions. Ask more only when an answer opens something you cannot safely decide. Stop when you could describe a normal day with the app and they would say "exactly".

Cover these, skipping what you already know:

1. The one thing the app must do. What do they open it for most often?
2. Who uses it: only them, or family too?
3. Which phone and computers do they have?
4. If the app needs AI of its own, such as reading photos or summarising: which AI do they already pay for, Claude or ChatGPT? You can often tell from the app you are running in, so confirm it instead of asking.
5. Which country are they in? Ask this early if the app needs an outside service, and say why: "Some services are not offered in every country, so this tells me which ones you can use."
6. What information goes in, and how: typing, photo, a file, another service?
7. Must it do something while nobody is looking at it, such as a reminder?
8. Must it work outside the house, or without internet?
9. How private is the information?
10. What do they pay now, and when does it renew? Only if they are replacing an app.
11. What should the app be called, and what is its icon? Ask this early, because it makes the app theirs.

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

**When the app needs AI of its own**, start with what they already pay for:

| | Good for | Know this |
|---|---|---|
| **Their Claude or ChatGPT plan** | Laptop home, and only they use the app | No extra bill. It uses the same limits as their chats, so heavy use can leave less for them |
| **A free AI key**, such as Google Gemini | Cloud home, or more than one person | Has daily limits. The company may use what they send. Check the country and the rules |
| **A paid AI key** | Cloud home, private information or heavy use | Costs a little for each use |
| **An AI on the laptop itself** | Very private information, on a strong computer | Free, slower and often less accurate |

Laptop home and only one user: offer their own plan first. Compare the options for their real use, for example five photos a day, and let them choose. How to connect it is in [build.md](build.md).

Before you offer their plan, read the current official rules. When this was written (December 2026), Anthropic said that `claude -p` and the Agent SDK count against the plan's limits when signed in with it, and that products made for other people must use an API key. OpenAI let `codex exec` use the ChatGPT sign-in, but recommended API keys for automation. Neither had a clear sentence about a personal app with one user. Tell them this in one line, and that the rules can change. **Never use their plan for an app that other people use, or put their sign-in on a cloud server.**

**When the app needs any outside service**, including an AI key or a map:
1. Check the official pages for the price, the free limits, the countries, what happens to their information, and whether the rules allow this kind of app.
2. Show the free option first. Then show a paid one, and one that runs on their own computer if it is realistic. For each, give the cost each month for their real use, any payment to start, and what happens to their information, in one line each.
3. Recommend the free option when its rules allow the app and the information is not sensitive. Recommend the paid one only with a clear reason. If the rules are unclear, say so.
4. If they choose a paid one, tell them the smallest payment, whether it can be refunded and how to turn off automatic payments. They pay only after they approve the plan.

**Check the home they chose:**

| | Old laptop | Cloud |
|---|---|---|
| Good for | Private data, large files, jobs that run all day, using their own signed-in browser | No spare laptop, sharing with people who will not install anything |
| Needs | A laptop with Windows 10 or macOS 13.5, or later, that stays plugged in and online | Free Vercel and Supabase accounts |
| Watch for | Stops when the power or internet stops | Supabase pauses a free project after about a week of low activity |

If the other home fits better, explain why in two sentences and let them choose.

## 4. Mock-ups

Make one page, `mockups.html`, with at least three clickable versions of the app, sized for a phone. Label them A, B and C. Use realistic made-up information in their language.

**High fidelity from the first round.** Each one should look like a finished app they could download today: real photos that are free to use where the app shows photos, finished icons, type, colours and spacing, and the main task working from start to end. No grey boxes, wireframes or placeholder text.

**At least three different design styles.** Each has its own mood, colours, type and way of organising the screen, such as calm and clean, dark and photo-led, or bright and playful. The same style with the parts moved around does not count. Give each style a short name. Look at every screen yourself at phone size and fix what is broken before you show them.

Ask what they like from each. Make the mix, show it, and repeat until they like it. Two rounds are usually enough.

## 5. The plan

Write `plan.html`. One page, no technical words. Its only goal at this stage is their approval, and it must not feel like a list of homework.

**Start with a clear box at the top**, before everything else, that says in their language:
- "You have one thing to do now: check that this is the app you want."
- "Then go back to the chat and say yes, or tell me what to change."
- "You don't need to do anything else on this page. When we start, I will walk you through every step, one at a time."

Then, in this order:

- The app's name and icon, and what it does in one sentence
- A normal day with it, in three or four steps
- The approved mock-up
- **In the first version**, and **Next**
- Where it lives and what that means for them
- What it costs each month, and what could go wrong
- **What happens after you say yes:** the steps in order
  - **The AI's jobs** first, including what you could do if they allow browser control
  - **Your jobs, later and with my help:** each thing only they can do, what it is in everyday words, why it is needed and how long it takes. Mark each one "Not now. I will guide you." No clicks, links or tick boxes here, because those come in the chat when it is time.

In the chat, repeat that the only thing to do now is approve the plan, and that you will guide them through the rest. Ask: "Is this the app you want?" Record the yes in `APP.md`.

After the yes, the page becomes the progress board. Change the box at the top to show what is finished and the **one** next step. Tick jobs off as they are finished.
