# Hive: team chat (channels, groups, DMs)

Run: `npm install && npm start`, then open http://localhost:3000

## Settings (environment variables)
- STORAGE: folder for data, uploads and messages. Put it on a persistent disk (default ./storage).
- SMTP_URL: for verification emails, e.g. smtps://user:pass@smtp.example.com. Without it, codes are printed in the server log.
- MAIL_FROM: sender address, e.g. "Hive <no-reply@yourdomain.com>".
- VAPID_SUBJECT: mailto:you@yourdomain.com (used by push notifications).
- PORT: default 3000.

## Features
Channels, invite-only groups (add people or share a 7-day invite link) and DMs (enforced on the server), replies, reactions, /task to-dos, unread dots,
online status, image and file sharing (10 MB), web push notifications (DMs, groups, and @mentions in channels),
email verification for new accounts, sign-in rate limiting, and unlimited message history loaded 100 at a time.

## Deploy
Any Node host (Render, Railway, Fly.io) with HTTPS. Start command: `npm start`. Push notifications and phone
installation both need HTTPS. On iPhone, add Hive to the Home Screen first, then tap the bell.

## App-store build (optional)
npx cap init Hive com.example.hive --web-dir=public, set server.url to your HTTPS address in capacitor.config.json,
then `npx cap add android` or `ios`.

## Limits to know
Messages are kept in memory and saved to JSON files, which suits teams of up to a few thousand people.
Phone-number (SMS) verification is not included: it needs a paid SMS provider such as Twilio.
Uploaded files are reachable by anyone holding the long random link.

## Customer chat and shared inbox (v3)
- Customers open `https://YOUR-HOST/chat` (or scan the QR from "Link / QR" in the sidebar). No sign-up. They come back to the same chat on the same device.
- Staff see every customer chat under "Customers", with status (open, waiting, done), owner and label. Replying marks a chat "waiting" and assigns it to you if nobody owns it. A customer reply reopens it.
- Internal notes (🔒) and /task items in a customer chat are never sent to the customer.
- Tasks can have a due date (📅 Due) and send a push reminder at 9:00 that day. 💳 sends an order/payment card; paste a payment link (https:// or upi://) and tap "✓ Paid" when it’s settled.
- ✨ AI: summarise, draft reply, follow-ups, translate. Set ANTHROPIC_API_KEY (and optionally AI_MODEL). Without a key the buttons say AI isn’t set up.
- PUBLIC_URL: your site address, used for the QR code behind a proxy.

## Multiple businesses, hours, search, reports (v4)
- Sign-in is now by email. "New here?" creates a business (you become its owner) or joins one with the owner’s team code (⚙️ Settings shows it). Each business has its own staff, chats, customers, files and link: `/chat?b=YOUR-SLUG`.
- Plans: new businesses start on "free" with 3 seats. No payment provider is connected. After you take payment, set the plan with
  `curl -X POST https://HOST/admin/plan -H "x-admin-key: $ADMIN_KEY" -H "content-type: application/json" -d '{"slug":"shop-a","plan":"pro","seats":20}'` (set ADMIN_KEY first).
- ⚙️ Settings (owner): business hours, greeting, and the closed message (sent at most every 6 hours per customer). 📊 Reports (owner): first-reply time, chats per person, busiest hours.
- Search box in the sidebar; edit, pin (📌), typing indicator, "Seen" receipts, more emoji (☺), mute per chat (🔔), voice notes (🎤), customer photos/files, video calls (📹).
- JITSI_URL: video calls use the public https://meet.jit.si by default, which may ask the host to sign in. Point this at your own Jitsi server for a smoother experience.
- Mobile apps: edit `capacitor.config.json` (appId and your https address), then `npm i @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios`, `npx cap add android` / `ios`, `npx cap open`. Building and publishing needs Android Studio / Xcode and store developer accounts.
