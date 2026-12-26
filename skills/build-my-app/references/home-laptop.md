# Give it a home: a laptop

The app runs on a laptop that stays on. They open it from any device in their Tailscale group. Nobody else can.

**One laptop:** do steps 1 and 2 of "Send it", so a private copy of the app exists. Then go to "Keep it running".

## Send it (main computer)

1. They create a free GitHub account. You sign in with the browser: they type the code and approve it.
2. Check that no key or personal information is in the saved versions. Then create a **private** repo and send the app.
3. Give them the message for the other laptop, with the repo name filled in:

> Move my app to this laptop. The app is in my private GitHub repo [name]. Read APP.md and the build-my-app skill in it. This laptop is the home. Set it up to run all the time, and tell me one step at a time what you need from me.

Keep the skill inside the repo so that the other laptop has it.

## Receive it (old laptop)

Check first: Windows 10 or later, or macOS 13.5 or later, enough free space, and the Claude or ChatGPT app opens. If not, offer the cloud home.

1. Sign in to GitHub in the browser, download the app and start it.
2. Move the real information over once. Check that the number of records matches. From now on, this laptop has the only live copy.

## Keep it running

1. **Start by itself.** Mac: a LaunchAgent that starts at login and restarts after a crash. Windows: a scheduled task at log on, that restarts on failure.
2. **Stay awake while plugged in.** Mac: turn on "Prevent automatic sleeping on power adapter when the display is off", and leave the lid open. Windows: sleep "Never", and lid "Do nothing" when plugged in. Some Windows laptops sleep anyway with the lid closed, so test it.
3. **Restart the laptop and test.** If someone must log in after a power cut, tell them. Do not turn on automatic login without explaining that anyone with the laptop could then open it.
4. **Safety.** Hard, open surface with air around it. If the battery looks swollen, stop using the laptop.

## Reach it from the phone

1. They create a Tailscale account and install it on the laptop and the phone, with the same account. On Windows, turn on "Run unattended".
2. Give the laptop a neutral name in Tailscale, such as `home-app`. Turning on HTTPS puts the name in a public list.
3. Share the app inside the group with `tailscale serve --bg <port>`. If it asks to turn on HTTPS, they approve it in the browser. **Never use Tailscale Funnel or open a port on the router.** Those make the app public.
4. **Test on the phone with Wi-Fi off.** This proves it works outside the house.
5. **Test privacy.** Turn Tailscale off on the phone and open the address again. It must not open.

**Family:** each person needs their own Tailscale account and must be added to the group or have the laptop shared with them. Everyone added can open the app. If they should not see each other's information, the app needs its own login.

## Home screen

- **iPhone:** Safari, Share, Add to Home Screen, turn on "Open as Web App", Add.
- **Android:** Chrome, the three dots, the install option, Install.

## Backups

- Make a safe copy of the database every day. Keep 7 daily and 4 weekly copies.
- A copy on the same laptop is not enough. Also copy it to a place they choose, such as another computer or a cloud folder they already use.
- Restore one copy into a test folder and check the numbers.
- Show the date of the last good backup inside the app.

## Updating later

They ask for changes on the main computer. You build and test there with sample information, then send it to GitHub. On this laptop: back up, download the new version, restart, check. If the check fails, go back to the previous version. Offer to make this automatic after the first update has worked by hand.
