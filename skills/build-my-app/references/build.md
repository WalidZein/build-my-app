# Build it

## Before the first piece

1. List what is missing on the computer, what each program is for and what it changes. Install after they agree.
2. Start `git` in the folder, even though nothing is online yet. Save a version after each working piece, so you can always go back.
3. **Test risky connections first.** If the app depends on another service, prove the hardest part with one tiny real test before you build around it. If it fails, go back to the verdict and offer the change.
4. Give them their first job if there is one, so they are useful while you work.

## Choices you make for them

- One responsive web app, designed for the phone first and working on a computer. It can be added to the home screen: a manifest, an icon, a proper name.
- Boring, popular tools with few parts. Prefer what you can test and what will still work in two years.
- **Laptop home:** one Node server and one SQLite file. The server listens on `127.0.0.1` only.
- **AI through their own plan (laptop home, one user):** the server on the laptop runs the AI program they are already signed in to, `claude -p` or `codex exec`, and reads its answer.
  - Put all AI calls in one small file, so that changing to an API key later is a small change.
  - Treat every photo and text as untrusted. Give the AI no tools, no project files and no permission to change anything. Claude: `--tools ""`, with the picture sent as `stream-json` input. Codex: `--ephemeral -s read-only -i <picture>`, started in an empty folder. Check the current options with `--help`.
  - Make sure no API key is set for that program, or it may bill the key instead of using the plan.
  - Ask for a fixed answer format and check it before you save it. Do one request at a time, with a time limit, and show a kind message with a manual way to continue when the plan's limit is reached.
  - The laptop where the app lives must be signed in too. Test it there after the move and after a restart.
- **Cloud home:** an app Vercel can host, with Supabase for the data and the login. They create the Supabase account now, because the database is a risky connection. Turn on Row Level Security for every table when you create it.
- Keep real information in the database, never only in the browser. Browsers can delete it.
- Arabic must read right to left, with numbers and mixed English in the correct order.

## The loop

**Show them something early.** Build the smallest version of the one main thing first, with sample information. Check that it opens and that the main task works once, then show it straight away, **before** the second agent tests it. Say: "This is an early look. It still has mistakes, and I am testing it now." Tell them roughly how long the testing may take, and let them play with it while they wait.

**Laptop home: try it on their phone now.** After the first piece has been tested, offer to open it on their phone. Do "Reach it from the phone" in [home-laptop.md](home-laptop.md) on this computer, with sample information. It is the most fun moment, and it finds problems that a computer cannot, such as the camera. Tell them the app opens only while this computer is awake, and that this address changes when the app moves to the old laptop.

**Cloud home:** show it at phone size on the computer. The phone comes when the app is online behind its login.

Then add one piece at a time:

1. **Build** one piece.
2. **Test** it with a second agent that did not build it. Use a subagent if your app has them. If not, do a separate test pass yourself and say so.
3. **Fix** what it found, and test again.
4. **Save** a version, tick the piece on `plan.html`, and show them.

Stop after three rounds on one piece. Show them what still fails and give them the choices: a simpler version, leaving it for later, or asking Walid (see "Reaching Walid" in [SKILL.md](../SKILL.md)). This protects their plan's usage limits.

**What to tell the tester:** the plan, the address of the running app and what this piece should do. Not how you built it, and not that you think it works. Ask it to use the app in a real browser like the person would:
- at phone size and at computer size
- finish the main task from start to end
- enter wrong, empty, very long and Arabic text
- close the app, open it again and check that nothing was lost
- report each problem with the steps to repeat it and a screenshot

Keep a small set of automatic tests for the parts that handle money, dates or deleting, and run them before each save.

## Done when

- The main task works from start to end with their own real information.
- The tester has no serious problem left.
- They have used it themselves and said yes. Remove the sample information after asking.
