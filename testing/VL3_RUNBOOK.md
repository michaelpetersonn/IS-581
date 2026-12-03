# VL3 runbook

Due: Sat Dec 5, 11:59 PM, uploaded as a document. Build under test: extension **0.1.5** (alert panel, time-saved counter, paste fallback).

## 1. Who counts (read this first)

The rubric caps the grade by who you test:

| Testers                     | Max score |
| --------------------------- | --------- |
| 3 or more actual customers  | 5         |
| 1 to 3 actual customers     | 4.5       |
| 3 or more friends or family | 4.5       |
| 1 to 3 friends or family    | 4         |

Your VL2 trio (Riley, Drew, Cody) can read as friends or coworkers again. Use them only as extras. For the score, recruit **3 or more** people who:

- sign up for new sites or apps at least monthly, or have been burned by spam or a breach (personas in [`recruiting.md`](recruiting.md#who-counts-as-an-actual-customer)),
- are Brevium coworkers you don't socialize with, or classmates you don't know well,
- would feel free to tell you the product is bad.

Screener question to add to the form in [`recruiting.md`](recruiting.md#screener): "How do you know the person recruiting you? (Close friend or family / Friend / Coworker or classmate I don't know well / Don't know them)". Exclude the first answer. Write the real relationship in your notes grid, not in the public repo.

## 2. Recruit

Pitch:

> "I'm testing a Chrome extension that reads a website's privacy policy and shows five plain-English findings. It takes 15 minutes on a video call, and I need you on Chrome on a laptop. You'd install a test extension beforehand. I'll send the steps."

Book 5 sessions to end up with at least 3. Details and the outreach message are in [`recruiting.md`](recruiting.md).

## 3. Send before the session

- Install steps: https://michael-peterson.com/IS-581/extension.html#install (download the zip, unzip, Developer mode, Load unpacked, choose the folder that contains `manifest.json`).
- Ask them to pin the icon and click **Turn on red alerts** once after installing. The sign-up and cookie panel only appears with red alerts on.
- Do not send the home page, and don't describe the panel, counter, or paste box.

## 4. Choose the test sites

Do this on your own Chrome with extension 0.1.5 before booking sessions. Record the final lists in your private notes and in section 3 of [`../docs/VALIDATED_LEARNING_3.md`](../docs/VALIDATED_LEARNING_3.md).

**Paste fallback (3 sites).** Pick sites where the extension shows "Couldn't find readable policy text" or can't find a policy link. In a quick header check of home pages, these either refused automated fetches (HTTP 403) or exposed no static privacy link, so they are good candidates. Confirm each in the real popup before using it:

| Candidate        | Why it's a candidate                         |
| ---------------- | -------------------------------------------- |
| nytimes.com      | Refuses automated fetches (403)              |
| zillow.com       | Refuses automated fetches (403)              |
| indeed.com       | Refuses automated fetches (403)              |
| ticketmaster.com | Refuses automated fetches (403)              |
| amazon.com       | No privacy link in the static home page HTML |

Keep the three that fail automatically every time you try them. If a site works automatically, drop it: it wouldn't test the fallback.

**Alert panel (2 or 3 sites).** The panel appears on pages with sign-up forms (two password fields, or one password field plus sign-up wording) or cookie banners (banner text with accept/reject buttons). Test candidate sign-up pages and a site with a cookie banner from your location. Keep the sites where the panel appears reliably, and write the list on the session card. Let testers also bring their own site, since that is closest to real use.

**Time-saved rotation.** duckduckgo.com and wikipedia.org, as in [`session-script.md`](session-script.md#time-saved-comparison). Re-check the answer key against the live policies first.

## 5. Run each session

Follow [`VL3_SESSION_SCRIPT.md`](VL3_SESSION_SCRIPT.md). Log one row in [`results-log.csv`](results-log.csv) within an hour (delete the example row first). Use tester IDs only; never put names, emails, or recordings in the repo.

## 6. After 3 or more sessions

1. Fill in the tables in [`../docs/VALIDATED_LEARNING_3.md`](../docs/VALIDATED_LEARNING_3.md) from the CSV. Compute medians with a spreadsheet.
2. Compare each result with its target and write the learnings with counts and quotes.
3. Replace the 150-second manual-read assumption behind the counter with your measured median manual-read time (a one-line change in `extension/lib/stats.js`) if you plan another round.
4. Export the document to PDF or Google Doc and upload it to Canvas before Sat Dec 5, 11:59 PM.

## Checks you can do alone first

- Panel: open a sign-up page with red alerts on and confirm the panel appears once; click Dismiss and reload to confirm it stays away.
- Counter: check three sites, open the popup, then untick **Show time saved** and confirm the line disappears.
- Paste: on a failing site, open the policy page, select all, copy, paste into the popup box, and click **Analyze pasted text**.
