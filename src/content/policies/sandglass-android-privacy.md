<!-- Mirrors PRIVACY.md at the root of the sandglass-android repo; rendered at /sandglass/privacy-android.
     Everything below this comment is a verbatim copy of that file: to update, replace it
     with the new file's text. The page fails the build if the text still holds a placeholder. -->
# Sandglass for Android — Privacy Policy

**Effective date:** 7 December 2026
**Applies to:** the Sandglass Android app (package `tech.rtmhd.sandglass`),
both the build distributed through Google Play and the APK served from
rtmhd.tech, from the first release whose Settings → About section has a
**Privacy policy** row
**Published by:** Rodgers T. Momanyi (RTM-HD)
**Contact:** the contact form at https://rtmhd.tech/#contact
**This page:** https://rtmhd.tech/sandglass/privacy-android

This policy covers the Android app only. The Sandglass Chrome extension works
differently (it signs in to Google and can show a Bing picture) and has its own
policy.

---

## The short version

Sandglass runs entirely on your phone. It has no back end, no accounts, no
analytics, no ads and no crash reporter. **The publisher operates no server
that the app talks to, and receives none of your data.**

Your calendar is read on the device, through Android's own calendar storage —
the same place your calendar app keeps it. There is no Google sign-in and no
OAuth of any kind: Android has already synced your calendars, and Sandglass
reads them with the one **Calendar** permission you grant. The access is
**read-only**; Sandglass cannot create, change, delete or answer any event.

The app itself sends your calendar to no one. The one network request it can
make is to download an `.ics` calendar feed **you** added, from the address
you gave it. One thing to know about: like most Android apps, Sandglass leaves
Android's own device backup switched on, and part of what it keeps on the
phone — including the titles of the meetings it is about to remind you of —
is included in that backup. §2 says exactly what.

---

## 1. What Sandglass handles

| Category | Examples | Why it is handled |
|---|---|---|
| Calendar events (from the calendars your phone syncs) | Title, start and end time, location, description, organiser name or address, colour, the calendar it belongs to, number of attendees, your own response (accepted, declined…), whether it repeats, its status, its calendar identifier (`UID`) | To pick the countdown target, draw the schedule, the home-screen widget and reminders |
| The list of calendars on the phone | Each calendar's name, colour, whether it is visible and synced, whether it is the primary one, and the account it belongs to (account name, account type and owner address) | For Settings → Calendars, and to recognise which calendar a per-calendar setting belongs to (§2) |
| Your own address | The owner address of your primary calendar | Only to find your own response among a feed's attendees, so a feed invitation you declined can be hidden like a declined device event. Used during a sync; not stored |
| `.ics` calendar feeds you add | The address (URL) you paste, the name and colour you give it, and the calendar text downloaded from it | To show events from calendars your phone does not sync |
| Your settings | Theme, palette, sand style, clock format, mode, timer and pomodoro lengths, working hours and days, reminder on/off and lead times, whether declined events show, per-calendar on/off and colours | To make the app behave the way you set it up |
| Countdown and reminder bookkeeping | A running timer or pomodoro, the event you pinned, the upcoming reminders (see §2), which reminders have already fired, when the next one is due, and whether the app has already asked for the Calendar and Notification permissions | So a timer survives the app being closed, reminders fire on time without re-reading the calendar, and no reminder fires twice |

Deliberate reductions:

- **Attendees are counted, never listed.** For a device event the app asks
  Android only how many attendee rows an event has; for a feed it counts the
  `ATTENDEE` lines. Who they are is not kept. The organiser's name or address
  is kept, because the event's details show it.
- **Descriptions are stripped of markup** (HTML tags and the like) as they are
  read, so scripts and tracking markup in an invitation never reach the app.
- **Only a short window is read:** from the start of today to 14 days ahead,
  at most 500 events after duplicates are merged.

There is also an optional **demo week** (Settings → Calendars → Demo events) of made-up sample events, generated on
the phone. It contains no data about you.

---

## 2. Where it is stored

Everything is stored by Android, inside the app's private storage on your
phone. Nothing is stored anywhere else by the app.

**In memory only, never written to storage:** the events read from your
calendars and feeds, and the calendar list. They are re-read on every sync and
are gone when Android closes the app.

**In the app's settings file** (one preferences file in the app's private
storage):

- your settings, including the list of feeds (name, address, colour, on/off);
- the per-calendar on/off and colour choices, and, beside each one for a
  calendar on the phone, a short one-way hash of the account it belongs to
  (account type, account name and owner address — never the names
  themselves), used to drop a choice that would otherwise land on a different
  calendar after a restore;
- the running timer or pomodoro and the pinned event's identifier;
- **the reminder plan:** for each reminder due in the next 48 hours (at most
  64), the event's title, location, calendar name, meeting link, start time
  and identifier. It is empty while reminders are switched off;
- the record of reminders already fired (an event identifier, the lead time
  and when it fired), the time of the next alarm, and two yes/no flags saying
  whether the Calendar and Notification permission dialogs have been shown.

**In a separate folder that is excluded from backup:** the text downloaded
from each `.ics` feed you added, so the feed still shows while you are offline.

### Android's device backup

The app does not switch off Android's own backup. If backup is on for your
phone, Android may include the app's **settings file** — everything in the
list above, including your feed addresses and the reminder plan's upcoming
event titles, locations, calendar names and meeting links — in your device
backup, which Android encrypts and stores in your Google account, and in a
transfer to a new phone. That is a transfer between you and Google (or
between your two phones) under Android's own terms; the publisher is not a
party to it and cannot read it. The downloaded feed text is **not** included.
To stop this, turn off backup in your phone's settings.

**One thing to be careful with:** a "secret address in iCal format" for a
calendar is a credential — anyone holding it can read that calendar. If you
add one as a feed, its address is in the settings file, and so in the backup.

---

## 3. What leaves your device, and to whom

The app makes network requests to exactly one kind of destination.

| Destination | When | What is sent | What is never sent |
|---|---|---|---|
| The `.ics` feed address you added yourself | When you press **Check link** while adding it, and again when you save it (saving, like the refresh button, downloads every feed you have switched on). Afterwards: when you press the refresh button; when you open or return to the app, change a calendar setting, or turn a feed on or remove one, each feed whose downloaded copy is more than an hour old; and from a background job about once an hour, which runs only while you have at least one feed switched on, only with a network connection and only when the battery is not low (it can also run soon after you add your first feed). The home-screen widget, the 15-minute background calendar read, reminders and the restart after a reboot never download a feed | An HTTPS `GET` request for that address, with `Accept` headers and the standard Android HTTP user-agent string (which names the Android version and device model). Only `https://` addresses are fetched (`webcal://` is treated as `https://`), and every redirect is checked against the same rule | No cookies, no account, no identifier of the app or of you, nothing about your other calendars, your events or your settings |

That is the complete list. In particular, there is **no request to any server
operated by the publisher**, no Google sign-in (`accounts.google.com`), no
Google Calendar API (`googleapis.com`), and no background picture service —
the Android app has no such feature.

Whoever runs a feed's server sees the request the way any web server does —
your IP address, a timestamp and the user-agent — and handles it under its
own policy.

**Links you open.** Some things open a web address in another app on your
request, never on their own: a reminder's or an event's **Join** button opens
the meeting link from that event (only links to recognised video-meeting
services become a Join button), and the rows in Settings → About open
rtmhd.tech in your browser. What happens next is that app's or website's
business.

### Permissions, and what each one is for

| Permission | What it is used for |
|---|---|
| Calendar (`READ_CALENDAR`) | Reading your calendars on the phone, read-only. Asked for only when you tap the button that requests it |
| Internet (`INTERNET`) | Downloading the `.ics` feeds you added — nothing else |
| Notifications (`POST_NOTIFICATIONS`, Android 13+) | Showing meeting reminders. Asked for only from the Reminders screen (Settings → Notifications → "Check reminders can reach you"). A reminder shows the event's title, its location, its calendar's name and how soon it starts; what your lock screen shows of it follows your Android notification settings |
| Alarms & reminders (`SCHEDULE_EXACT_ALARM`) | Making reminders fire on the minute. Optional: without it they still fire, at a moment Android chooses |
| Run at startup (`RECEIVE_BOOT_COMPLETED`) | Re-arming reminders after the phone restarts, the app updates, or the clock or time zone changes |
| `WAKE_LOCK`, `ACCESS_NETWORK_STATE`, `FOREGROUND_SERVICE` | Declared by Android's WorkManager library, which runs the background sync: it keeps the phone awake for the length of a job and waits for a connection before the feed job. They give the app no access to any data |

None of these sends anything anywhere by itself.

### How to verify this yourself

Watch the traffic rather than trusting this page: with a network monitor on
your phone or on your router, use the app with no feeds added and you will see
no requests from it at all; add a feed and the only requests are to that
feed's address.

---

## 4. What the publisher receives

Nothing.

There is no account to create, no licence key, no analytics, no advertising
identifier, no A/B testing and no "anonymous usage statistics". The app
contains no crash reporter and no third-party code other than Android's own
AndroidX / Jetpack libraries.

One thing is outside the app: if you installed Sandglass from Google Play and
allowed your phone to share usage and diagnostics with Google, Android itself
may send Google technical crash and performance reports about apps, and
Google shows developers those reports for their own apps in aggregate in Play
Console. The app does not create or send these, and does not add anything to
them.

If Sandglass ever gains a feature that sends data anywhere, this policy will be
updated before that feature ships, and the change will be described in §8.

---

## 5. How long things are kept

| Data | Retention |
|---|---|
| Events and the calendar list | In memory only, replaced on every sync, gone when Android closes the app |
| Downloaded feed text | Until the next successful download of that feed, or until you remove the feed |
| Feed list and settings | Until you change them, clear the app's storage, or uninstall |
| Reminder plan | Rebuilt on every sync; only reminders due in the next 48 hours; emptied while reminders are switched off |
| Record of fired reminders | Entries are deleted 24 hours after they fired |
| Timer or pomodoro | Until you reset it or start another |
| Pinned event | Until you unpin it, or until the app, while open, finds the event is no longer in your calendar's 14-day window |
| Account hashes beside calendar choices | As long as the choice they belong to |

---

## 6. Your control, and deleting your data

None of this requires contacting anyone.

- **Stop the app reading your calendars:** Android Settings → Apps →
  Sandglass → Permissions → Calendar → Don't allow. A single calendar can be
  switched off in Sandglass under Settings → Calendars.
- **Remove a feed and its downloaded copy:** Settings → Calendar feeds → the
  feed's remove button. The downloaded text is deleted with it.
- **Stop reminders:** switch off Settings → Notifications → "Remind me before
  events" (the reminder plan is then emptied), or deny the Notifications
  permission.
- **Delete everything on the phone:** Android Settings → Apps → Sandglass →
  Storage → Clear storage, or uninstall the app. Android deletes all of the
  app's storage.
- **Backups:** what Android has already backed up is managed from your
  phone's backup settings and your Google account, not from the app.

---

## 7. Children

Sandglass is a productivity tool for general audiences. It is not directed at
children, has no sign-up, and collects nothing.

---

## 8. Changes to this policy

If this policy changes materially — in particular, if any data ever begins to
leave your device to a destination not listed in §3 — the effective date at the
top will be updated, the change summarised here, and the new version published
before the corresponding release.

| Date | Change |
|---|---|
| 7 December 2026 | First published. Earlier builds (1.0.0 and 1.0.1) kept the downloaded feed text in a folder that Android's device backup includes; from this release it is kept in a folder excluded from backup, and the old copy is moved there the first time the app runs. |

---

## 9. Contact

Questions, corrections, or a request about your data: use the contact form at
**https://rtmhd.tech/#contact**.

Publisher: Rodgers T. Momanyi (RTM-HD)
Home page: https://rtmhd.tech/sandglass

---

*Sandglass is an independent project. It is not affiliated with, endorsed by,
or sponsored by Google LLC or Microsoft Corporation. Google is a trademark of
Google LLC.*
