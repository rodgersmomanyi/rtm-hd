<!-- Mirrors PRIVACY.md at the root of the nooglerglass repo; rendered at /sandglass/privacy.
     Everything below this comment is a verbatim copy of that file: to update, replace it
     with the new file's text. The page fails the build if the text still holds a placeholder. -->
# Sandglass — Privacy Policy

**Effective date:** 7 December 2026
**Applies to:** the Sandglass Chrome extension, version 2.1.0 and later
**Published by:** Rodgers T. Momanyi (RTM-HD)
**Contact:** the contact form at [rtmhd.tech/#contact](https://rtmhd.tech/#contact)

---

## The short version

Sandglass runs entirely inside your browser. It has no back end, no
accounts, no analytics and no telemetry. **The extension sends none of your data
to us** — it never contacts any server belonging to the publisher.

Your calendar data is fetched by your own browser, directly from Google (or from
an iCalendar feed you added yourself), cached on your own machine, drawn as an
hourglass, and thrown away when you sign out or uninstall.

The Google Calendar access requested is **read-only**. Sandglass cannot
create, edit, delete, move or RSVP to anything on your calendar, because the
permission to do so is never asked for.

One thing that is on before you touch anything: the **daily background picture**
is enabled by default, so installing Sandglass fetches an image from Bing
straight away. §3 says exactly when that happens and §7 says how to switch it
off.

---

## 1. What Sandglass handles

| Category | Examples | Why it is handled |
|---|---|---|
| Calendar events | Title, start and end time, location, description, organiser name or address, colour, number of attendees, meeting link, your own response status | To pick a countdown target and draw the schedule list |
| Event bookkeeping | Alongside each event: its calendar's unique identifier for it (`iCalUID`), the event's status (confirmed, tentative, cancelled), when it was last modified, and whether it is part of a recurring series | To merge the same meeting appearing on two connected calendars into one row instead of two, and to keep the newer copy when they disagree |
| Google account address | The signed-in account's primary calendar address, e.g. `you@example.com` | Shown in Settings so you know which account is connected |
| OAuth access token | A short-lived Google access token | To authorise the read-only Calendar API request |
| iCalendar (.ics) feeds | The URL you paste, or the file you import, and the calendar text it contains | To read events from calendars that are not Google's |
| Your settings | Theme, sand style and palette, clock format, mode, timer and pomodoro lengths, working hours and days, notification lead times, per-calendar colours and toggles, background preferences | To make the extension behave the way you set it up |
| Background images | Bing's daily image and its caption, or images you upload yourself | To draw the picture behind the hourglass |

Two deliberate reductions are worth naming, because they are choices, not
accidents:

- **Attendees are stored as a number, never as a list.** Sandglass keeps
  "12 attendees"; it does not keep who they were. The one exception is the
  organiser's display name or address, which is shown on the event detail sheet.
- **Event descriptions are stripped of HTML and truncated to 2,000 characters**
  before they are stored, so scripts and tracking markup in a meeting invitation
  never survive into the extension.

---

## 2. Where it is stored

Everything is stored by Chrome, on your machine, using the extension storage
areas below. Nothing is stored anywhere else.

### `chrome.storage.sync` — follows your Chrome profile

One `settings` object holding your preferences, your per-calendar colours and
toggles, your list of iCalendar feeds (name, URL, colour, refresh interval), your
background preferences, and — if you set one — your own OAuth client ID.

If you have Chrome Sync switched on, Chrome replicates this through **your own
Google account**, exactly as it does your bookmarks. That is a transfer between
you and Google under Chrome's own privacy policy; the publisher of this extension
is not a party to it and cannot read it. If you would rather this did not happen,
turn off extension syncing in Chrome's settings.

**One thing to be careful with:** a Google Calendar "secret address in iCal
format" is a credential — anyone holding it can read that calendar. If you add
one as a feed, its URL is stored in this synced settings object.

### `chrome.storage.local` — this machine only, never synced

- Your cached events for the current window (see §5 for how long)
- Per-calendar status rows: name, colour, event count, last sync time, last error
- Whether you are signed in, the connected account address, the last sync time,
  the last sync or authentication error
- Two words of sign-in bookkeeping: which sign-in path this build offers, and
  which one actually issued the token you are holding. No token and no account
  details are in either
- The bodies of imported `.ics` files and fetched feeds
- Timer state, the pinned hourglass target, the "already notified" bookkeeping
  that stops the same reminder firing twice, and the meeting link a reminder's
  **Join** button needs until you act on it
- Background images: today's image, up to 8 images you uploaded, a 4-day cache of
  recently viewed days, up to 120 days of image *metadata* (date, title, credit,
  URL — no pixels), and the last background error message, which is what
  Settings → Background shows you

### `chrome.storage.session` — memory only, gone when Chrome closes

The Google access token, its expiry, and a one-word tag recording which sign-in
mode it belongs to — but **only when the token came from the browser-window
sign-in flow**. That is the case if you supplied your own OAuth client ID, or if
a Chrome profile signed out of Google fell through to the browser window.

On the ordinary Chrome Web Store path — signing in through Chrome's own account
picker — **nothing is ever written here.** Chrome holds that token itself, and
the extension deliberately keeps no second copy of it: a copy could only go stale
behind Chrome's, and it could not be revoked.

Either way this area is never written to disk, and a browser restart loses the
token, which is the intended behaviour.

---

## 3. What leaves your device, and to whom

The extension makes network requests to exactly four kinds of destination, and no
others.

| Destination | When | What is sent | What is never sent |
|---|---|---|---|
| `accounts.google.com` | Two different cases. **Sign-in and silent renewal — only when the browser-window flow is the one in use**, i.e. you supplied your own OAuth client ID, or a Chrome profile signed out of Google fell through to the browser window. Renewal is roughly hourly while you are signed in, plus once at browser startup. On the ordinary Web Store path this extension makes no request here to sign you in at all — Chrome's own account picker fetches the token itself, as Chrome. **Sign-out — always**, on every install and whichever flow issued the token, whenever there is one to revoke | The OAuth authorisation request (client ID, the read-only calendar scope, a random anti-forgery value). A silent renewal additionally sends a **login hint containing the connected account's email address**, so Google can refresh the right account without showing you a picker. On sign-out, a best-effort request to revoke the token, and nothing else | Nothing about your calendar, your events or your settings |
| `www.googleapis.com` | Every sync (about every 5 minutes while Chrome is running), and when you press Sync | Your access token in an `Authorization` header, plus the time window being requested | No cookies, no identifiers beyond the token, nothing about your other calendars or settings |
| `www.bing.com` | While the daily background is enabled — **which it is by default**. The full list of triggers is below the table | Anonymous `GET`s for a picture and its caption | No account, no identifier, no calendar data, nothing about you |
| Any `.ics` feed URL you added yourself | On the refresh interval you chose for that feed (default 60 minutes). Also, ignoring that interval: **three times while you add it** — once when you press **Check link**, once when you press **Save**, and once on the sync that immediately follows — and again each time you press **Sync**, press ↻ on the feed's row, change its colour, switch it off or on, or add or remove any other calendar. A calendar you imported as a file or pasted as text is never fetched at all: it has no URL | An anonymous `GET` for the calendar file, credentials explicitly omitted | Nothing but the request for the file you asked for |

That is the complete list of requests the extension makes. There is no fifth
destination. In particular it makes **no request to any server operated by the
publisher**.

The publisher's website, `rtmhd.tech`, appears only as two links in
Settings → About (the Android app page and a donation page). Like meeting links,
Bing's photo-credit link, the Google Cloud Console link under Settings → Advanced
and the calendar-settings link in the Add calendar dialog, they open in a new tab
only when you click them, with no referrer and nothing from the extension
attached.

Google and Microsoft will see these requests the way any web server sees a
request — an IP address, a timestamp, a user agent — and handle them under their
own privacy policies. That is unavoidable for any software that fetches anything,
and it is the only place your data touches a third party.

### When `bing.com` is actually contacted

The daily background is **on by default**, so this starts before you have
touched anything. Being specific matters more here than being reassuring:

- **On install, and on every browser startup.** Two requests: one for the day's
  image list, one to download that day's image. That is the whole of what an
  install puts on the wire.
- **Every 3 hours** while Chrome is running, one request for the image list. It
  is followed by an image download only when the day has actually rolled over —
  Bing changes its picture at local midnight per market — or when there is no
  cached image to show, which is the case after a failed download and after you
  have switched the source back on.
- **Stepping through days** with `[` and `]`, or clicking a day in the Settings →
  Background gallery. Image bytes are cached only **4 days deep**, so any day
  outside that small cache is downloaded again — walking back through a full
  120-day history can mean up to 120 image downloads. A day that is not in the
  stored history at all costs an extra image-list request first.
- **Changing the market**, which asks for that market's list and downloads its
  current image.
- **The Settings → Background gallery itself.** Each row shows a thumbnail
  loaded from `bing.com`. It opens 24 rows at a time and loads 24 more each time
  you ask for more, so a full 120-day history is at most 120 small images, and
  only if you page all the way down. (A thumbnail size Bing no longer serves is
  retried once at a larger size, then dropped — the row keeps its date and
  title.) The gallery is hidden entirely while the background is off, so opening
  this page to switch the feature off does not itself contact `bing.com`.
- **Pressing Retry** after a failure, and pinning a day whose image is not
  cached.

Set **Settings → Background → Source** to *None* (or *My image*) and every one of
these stops. Nothing else in the extension talks to `bing.com`.

**About cookies, precisely.** The two requests the background service worker
makes — the image list and the image download — set `credentials: "omit"`, so no
cookies are attached to either. The gallery thumbnails are ordinary `<img>`
elements rather than those requests, so they are loaded as anonymous
cross-origin images with a `no-referrer` policy, which likewise sends no cookies
and does not tell Bing which page asked. **One exception, and it is a real one:**
if storage is full or an image download failed, Sandglass degrades to pointing
the CSS of whichever surfaces show the background straight at the Bing image URL
instead of keeping a copy. A CSS background load accepts neither of the two
controls above — there is no way to mark it anonymous or strip its referrer — so
that image request is an ordinary one and will carry any `bing.com` cookies your
browser already holds. It is a degraded state, it is reported in
Settings → Background, and switching the background off ends it.

### The permission model behind this

- `https://www.googleapis.com/*` and `https://www.bing.com/*` are requested at
  install time, because the calendar is the point of the extension and the daily
  background is on by default.
- **No other site is accessible to Sandglass until you add a feed.** `https://*/*`
  is declared as an *optional* host permission, and Chrome only grants it in
  response to your click on **Add calendar**. Decline the prompt and the extension
  holds no access to that site. If you later take that access away, pressing ↻ on
  the feed's row asks for the same permission for the same site again.
- **The wildcard itself is never requested.** When you add a feed, the extension
  asks Chrome for the single origin of the URL you pasted — `https://that.host/*`
  and nothing else. The wildcard exists in the manifest only because a calendar
  file can be hosted anywhere and the extension cannot know the host in advance.

### How to verify all of this yourself

The extension has no build step and no minification — the source in the package
is the source that runs, so you can read it. But the authoritative check is to
watch the traffic, because that catches everything regardless of what the code
looks like:

1. Open the **Network** tab of DevTools on the service worker
   (`chrome://extensions` → Sandglass → **service worker**). This is where the
   calendar sync, the token renewal and the background image requests appear.
   Leave it open across an install, a sign-in and a sync.
2. Open the **Network** tab on the dashboard page itself (right-click →
   Inspect). This is where the page's own image loads appear — the wallpaper and
   the Settings → Background gallery thumbnails. A service-worker-only check
   would miss them, which is why both are listed here.

Between those two panels you see every byte the extension sends or receives.
Nothing should appear that is not in the table above.

---

## 4. What the publisher receives

Nothing from the extension.

If you click one of the two links to `rtmhd.tech` in Settings → About, your
browser opens that page like any other page you visit, and a donation made there
is handled by the payment processor, not by the extension.

There is no account to create, no licence key, no crash reporter, no analytics
SDK, no advertising identifier, no A/B testing framework, and no "anonymous usage
statistics" toggle hiding a data stream. The extension bundles no third-party
code of any kind.

If Sandglass ever gains a feature that sends data anywhere, this policy will be
updated before that feature ships, and the change will be described in §9.

---

## 5. How long things are kept

| Data | Retention |
|---|---|
| Calendar events | Replaced wholesale on every successful sync. The cache only ever holds events between the start of today and 14 days ahead, capped at 500 events after merging duplicates. Older events are not archived; they are simply gone from the next sync onward. |
| Access token | About one hour, in memory only. Cleared when Chrome closes, when you sign out, and whenever Google rejects it. |
| Account address, sign-in state | Until you sign out or uninstall. |
| Per-calendar status rows (name, colour, event count, last sync time, last error) | Rewritten on every sync. The Google rows are deleted when you sign out; a feed's row is deleted when you remove the feed. |
| Timer state (the timer's absolute deadline or the pomodoro's anchor time, and whether it is paused) | Until you press Reset or start a different one. Switching modes does not clear it. A timer that has already run out keeps its expired deadline in storage until one of those happens. |
| The pinned hourglass target (one event id) | Until you unpin it, or until a dashboard or side-panel page is open and notices the event has ended or dropped out of the synced 14-day window. That expiry check lives in the page, not the background worker — the worker reads the pin to draw the toolbar badge but never clears it — so a profile that pins something and then stops opening either surface keeps the id. **Signing out deletes it outright**, which is the part that matters here: an id for an event on your primary calendar has your account address inside it. |
| iCalendar feed list | Until you remove the feed. |
| Fetched and imported `.ics` bodies | Until you remove that calendar. |
| Notification bookkeeping | Pruned every minute; entries older than 24 hours are deleted. A pending meeting link is deleted the moment the notification is clicked, actioned or dismissed. |
| Background image bytes | Today's image, plus a cache of the 4 most recently viewed days, evicted oldest-first under a self-imposed 6 MB ceiling. **Deleted outright the moment you set Settings → Background → Source to *None*** — a feature you have switched off does not keep sitting on your storage. (Switching it back on downloads today's image again.) |
| Background image metadata | The 120 most recent days (date, title, credit, URL — no pixels). Kept across a switch to *None*, because it is records rather than pixels and it is what lets the day arrows reach past Bing's own 8-day window. |
| Images you upload | Up to 8, kept until you delete them. **They are never deleted automatically** — not to make room, and not when you switch the source to *None*. The extension asks instead. |
| Settings | Until you change them or uninstall. |

---

## 6. The Google Calendar scope, and Google's Limited Use rules

Sandglass requests exactly one Google scope:

```
https://www.googleapis.com/auth/calendar.readonly
```

It is read-only. There is no scope that would allow writing, and no code path
that attempts one. Sandglass does not request a profile or email scope either
— the account address it displays is simply the identifier of your primary
calendar, which the Calendar API returns as part of the calendar list you already
granted access to.

**Limited Use disclosure.** Sandglass's use and transfer of information
received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements. Concretely:

- Google user data is used **only** to provide the user-facing features described
  in this policy and the store listing — drawing the countdown and the schedule.
- It is **not** transferred to anyone, except as necessary to provide those
  features (which, as §3 shows, means it is not transferred at all).
- It is **not** used for advertising, ad personalisation, credit assessment,
  lending, or any purpose unrelated to the extension's single purpose.
- It is **not** sold, and it is **not** used to train any generalised or
  personalised machine-learning or AI model.
- **No human reads it.** Nobody at the publisher can — it never leaves your
  machine.

---

## 7. Revoking access and deleting your data

You are always in control, and none of these steps require contacting anyone.

**To disconnect Google and delete the cached calendar data**
Dashboard → **Settings → Google Calendar → Disconnect**. (The **Sign out** button
in the dashboard header does exactly the same thing.) This revokes the access
token with Google (best effort), clears Chrome's cached tokens, and deletes from
local storage: the cached events, the per-calendar status rows for the Google
calendars, the account address, the sign-in state, the pinned hourglass target
and the notification bookkeeping. It also removes the Google entries from the
**synced** per-calendar preferences — a Google calendar's identifier is an email
address, and leaving those behind would leave that address replicated through
Chrome Sync after you had signed out. Your `.ics` calendars and their preferences
are deliberately left alone, so signing out of Google does not silently remove
the other calendars you set up.

**To revoke Sandglass's access from Google's side**
Go to [myaccount.google.com/permissions](https://myaccount.google.com/permissions),
find Sandglass in *Third-party apps with account access*, and choose **Remove
access**. Do this if you have uninstalled the extension without signing out
first. Revocation from this page is authoritative — after it, no token the
extension might still hold will work.

**To remove an iCalendar feed and its stored copy**
Dashboard → **Settings → Calendars** → the feed's row → **Remove**. The feed's
cached body is deleted with it.

**To stop all requests to Bing**
Dashboard → **Settings → Background → Source → None** (or *My image*). No request
to `bing.com` is made in either state. Choosing *None* additionally deletes the
cached image bytes — today's picture and the 4-day cache — from local storage;
see §5. Your own uploads are kept, because they cannot be downloaded again.

**To delete uploaded background images**
Dashboard → **Settings → Background** → the image's **Delete** control.

**To delete absolutely everything**
Remove the extension at `chrome://extensions`. Chrome deletes the extension's
local, session and synced storage with it. If Chrome Sync had already replicated
the settings object to your other machines, removing the extension on those
machines clears it there too.

---

## 8. Children

Sandglass is a productivity tool for general audiences. It is not directed at
children, it has no sign-up flow, and it collects nothing beyond what is
described above.

---

## 9. Changes to this policy

If this policy changes materially — in particular, if any data ever begins to
leave your device to a destination not listed in §3 — the effective date at the
top will be updated, the change will be summarised here, and the new version will
be published before the corresponding release reaches the Chrome Web Store.

| Date | Change |
|---|---|
| 7 December 2026 | First published, for version 2.1.0. |

---

## 10. Contact

Questions, corrections, or a data request:
the contact form at [rtmhd.tech/#contact](https://rtmhd.tech/#contact)

Publisher: Rodgers T. Momanyi (RTM-HD)
Home page: [rtmhd.tech/sandglass](https://rtmhd.tech/sandglass)

---

*Sandglass is an independent project. It is not affiliated with, endorsed by,
or sponsored by Google LLC or Microsoft Corporation. Google, Google Calendar and
Chrome are trademarks of Google LLC; Bing is a trademark of Microsoft
Corporation.*
