# Give it a home: the cloud

Vercel is the computer. Supabase is the hard drive. The address is on the public internet, so the login does the protecting. Follow every privacy step.

Use the official Vercel and Supabase connectors, plugins or skills when they are available. Read the current install steps on the official pages.

## Send it

1. They create a free GitHub account. You sign in with the browser: they type the code and approve it.
2. Check that no key or personal information is in the saved versions. Then create a **private** repo in their personal account and send the app.
3. They sign up to Vercel **with that GitHub account**. Import the repo. Every change you send now updates the site.
4. Save versions with the email of their GitHub account. The free Vercel plan refuses versions from anyone else in a private repo.
5. Put the Supabase address and **publishable** key in Vercel's environment variables. If the server needs the **secret** key, they paste it into Vercel themselves. It must never reach the browser or the repo.
6. Add the new address to Supabase's allowed login addresses.

## Lock it

1. Create a login for each person in Supabase. Then turn off "Allow new users to sign up".
2. Row Level Security is on for every table, and each rule says exactly who can read and change a row. Files need rules too.
3. **Prove it.** A tester without a login tries the pages, the server addresses and the database with the publishable key. It must get no private information and change nothing. A second test login must not see the first person's information, unless they share it on purpose. Try to create a new account: it must be refused.
4. Do not move real information in until all of this passes.

## Home screen

Test sign-in on the phone, then:
- **iPhone:** Safari, Share, Add to Home Screen, turn on "Open as Web App", Add. They sign in once more inside the app.
- **Android:** Chrome, the three dots, the install option, Install.

## Backups

The free Supabase plan has no automatic backups, and it pauses a project after about a week of low activity.

- Run a small job every week that exports all the information. A scheduled GitHub Action in the private repo works. Keep its key in GitHub's encrypted secrets.
- Before you set it up, tell them that a copy of their information will be in their private GitHub repo. For sensitive information, encrypt it or offer another place.
- Also give the app a "Download my data" button.
- Restore one copy into a test project or test tables and check the numbers.
- Tell them what a paused project looks like and how to resume it from the Supabase dashboard. Their information is still there.
