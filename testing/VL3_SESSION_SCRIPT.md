# VL3 session script (15 minutes)

**Length:** 15 minutes of tasks, then a 3-minute survey. One moderator runs the session, times the tasks, and fills in one row of [`results-log.csv`](results-log.csv) within an hour.

**Build under test:** extension 0.1.5 on Chrome (laptop or desktop). Every VL3 tester uses the extension, because all three new features live in it. Read the lines in quotes; everything else is moderator guidance. Metric IDs (M1 to M9) refer to [`metrics.md`](metrics.md).

## What this round measures

| Metric                       | What you record                                                                                                                  | Target                                                              |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| M8 Time saved (VL2 baseline) | Manual read seconds minus extension seconds, same three questions                                                                | Median at least 60 s saved                                          |
| M2 Time to first result      | Seconds from clicking the toolbar icon to five checkpoints                                                                       | Median at most 60 s                                                 |
| Alert panel                  | Noticed it before any hint (Y/N); changed behavior (declined cookies, guest checkout, opened the policy, left); annoyance 1 to 5 | Most notice; at least 1 behavior change; at most 2 median annoyance |
| Time-saved counter           | Intent to use (1 to 5) with the counter visible versus hidden                                                                    | At least 4 of 5 testers rate 4+ with it visible                     |
| Paste fallback               | Rescued (Y/N) and seconds on each of 3 sites where automatic discovery fails                                                     | 3 of 3 rescued; median at most 60 s                                 |

## Before the session

- Send the install link ahead of time: https://michael-peterson.com/IS-581/extension.html#install. Ask the tester to install it and click **Turn on red alerts**. If they can't pre-install, install together and record the install time; the session will run about 5 minutes longer.
- Confirm on your own browser that the panel appears on the sites you plan to use for Task 3 (see [`VL3_RUNBOOK.md`](VL3_RUNBOOK.md#choose-the-test-sites)). Consent banners vary by country and by day.
- Open the paste-fallback sites in a scratch tab and confirm the extension fails to find the policy automatically on each one. Replace any site where it works.
- Assign the tester's time-saved rotation (A or B, see [`session-script.md`](session-script.md#time-saved-comparison)) and counter order (visible-first on odd testers, hidden-first on even testers).
- Have ready: stopwatch with laps, the question card with the three core questions, the answer key in [`session-script.md`](session-script.md#answer-key-for-the-core-question-set), and the note grid at the bottom of this page.

## Timeline

| Time  | Step                                        | Metric         |
| ----- | ------------------------------------------- | -------------- |
| 0:00  | Intro and consent                           |                |
| 1:00  | Task 1: read a policy yourself (cap 3 min)  | M8 baseline    |
| 4:00  | Task 2: check the other site with the popup | M8, M2, M4     |
| 6:00  | Task 3: sign-up and cookie panel            | Panel metrics  |
| 9:00  | Task 4: counter visible versus hidden       | Counter intent |
| 11:00 | Task 5: paste fallback on 3 sites           | Paste metrics  |
| 14:00 | Wrap-up                                     |                |
| 15:00 | Survey (3 min)                              |                |

If a task runs long, cut Task 5 from three sites to two and note it. Never cut Task 3 or 4: they are what this round tests.

## 1. Intro and consent (1 min)

Read the consent and recording lines from [`recruiting.md`](recruiting.md#consent-and-recording).

> "Thanks for doing this. I'm testing c3nsor, an early tool that reads a site's privacy policy and shows what it says about your data. We're testing the product, not you. Please think out loud. I won't help much during tasks, but I'll step in if you get stuck. c3nsor uses rules, not AI, so it can miss nuance, and it isn't legal advice."

Do not mention the alert panel, the counter, or the paste box. Testers should find them on their own.

## 2. Task 1: read a policy yourself (up to 3 min)

Use the tester's Rotation A or B site (duckduckgo.com or wikipedia.org). This task doesn't use c3nsor.

> "Imagine you're about to sign up for [site]. Here are three questions. Starting from the home page, find the privacy policy and answer them however you normally would. Take as long as you need, up to 3 minutes, and tell me if you'd give up."

Show the question card, open the home page, start the timer. Stop at the last answer, a give-up, or 180 seconds (record 180 and mark a timeout). Don't confirm or correct answers.

## 3. Task 2: check the other site with c3nsor (up to 2 min)

> "Now imagine you're about to sign up for [other site]. Open it and use the c3nsor extension to answer the same three questions."

Start the timer when the tester opens the site. Lap when they click the toolbar icon, and stop at the last answer. Lap to the five checkpoints appearing is **click-to-result** (M2); the full time is the M8 extension time. Score answers against the answer key. Ask: "What does '5 of 5' mean to you?"

Note the counter without drawing attention to it. The tester may notice the time-saved line in the popup; record any comment in the grid.

## 4. Task 3: sign-up and cookie panel (3 min)

Red alerts must be on (the tester did it in setup). Don't say what will happen.

> "Pick a site or app you're thinking of signing up for, or one of these: [site from the runbook list]. Go to its sign-up page, or its home page if it shows a cookie banner, and go through it the way you normally would. Stop before entering real personal details."

Observe silently for up to 90 seconds after the page loads:

- **Noticed (Y/N):** did the tester look at, read, or mention the c3nsor panel before you said anything? Mark N if they only noticed after a hint.
- **Behavior change:** did they decline or limit cookies, choose guest checkout, click the toolbar icon, open the policy, change what they entered, or leave? Record which. "None" is a valid result.
- **Dismiss:** note whether they dismissed it and whether it came back on reload (it should not).

Then ask: "What was that box in the corner? What did you think it was saying?" and "How annoying was it, 1 (not at all) to 5 (very)?" Record `panel_annoyance_1to5`.

If no panel appeared (a banner didn't match, or the site wasn't a sign-up page), record `panel_type` as none, note the site, and try the next site from the list. Don't count a session where the panel never had a chance to appear as a "did not notice".

## 5. Task 4: time-saved counter, visible versus hidden (2 min)

By now the tester has checked at least two sites, so the popup counter shows a real number. Open the popup.

> "At the top of the popup c3nsor estimates how much reading time it has saved you. On a 1 to 5 scale, where 1 is not at all likely and 5 is extremely likely, how likely would you be to keep using c3nsor with this showing?"

Then open the footer, untick **Show time saved**, and ask the same question with the counter hidden. For hidden-first testers, untick first, ask, tick it back on, and ask again. Record both ratings and `counter_order`.

Ask one open question: "Did the number make you believe the tool was worth it, or did it feel like a gimmick?"

Reminder when you write this up: the number is an estimate (about 2 minutes saved per site), not a measurement. Say so in the report.

## 6. Task 5: paste fallback on three hard-to-find sites (up to 3 min)

Use the three sites from your runbook list, one at a time, in the same order for every tester. These are sites where the extension doesn't find a readable policy by itself.

> "Open [site]. Use c3nsor to see what its policy says. If it can't find the policy by itself, do whatever you think makes sense."

Start the timer when you name the site. Stop when five checkpoints appear, or at 90 seconds (mark not rescued).

- Don't mention the paste box. Note whether the tester opens **Policy not found? Paste the policy text** unaided or after reading the error message.
- If the tester stalls for 30 seconds, you may say "Is there anything in the popup that might help?" and mark the site **Assisted**.
- Record `Y` only for sites where findings appeared from pasted text or an entered policy URL. Record seconds for every site.
- After the third site, compute the median of the three times for `paste_median_sec`.

## 7. Wrap-up (1 min)

1. "What was the most useful part? The most confusing part?"
2. "Would you leave the panel on? Why or why not?"
3. "Would you use this before signing up for something?"
4. "If you could change one thing, what would it be?"

Then: "Last step: a 3-minute survey. Your tester ID is T__." Survey link: `[PASTE GOOGLE FORM LINK HERE]` (see [`survey.md`](survey.md), questions 19 to 21 are new for VL3).

## Note-taking grid

Copy this grid for each session.

Tester ID: ____ Persona: ____ Rotation: A / B Counter order: visible-first / hidden-first Date: ____ Browser: ____ Relationship to me: ____ (must not be close friend or family)

| Task                        | Result                                     | Seconds | Observations and quotes |
| --------------------------- | ------------------------------------------ | ------- | ----------------------- |
| 1. Manual read (site: ____) | correct ___/3, timeout Y/N                 |         |                         |
| 2. c3nsor (site: ____)      | correct ___/3; click-to-result ___         |         |                         |
| 3. Panel (site: ____)       | noticed Y/N; change: ____; annoyance ___/5 | n/a     |                         |
| 4. Counter                  | visible ___/5; hidden ___/5                | n/a     |                         |
| 5a. Paste (site: ____)      | rescued Y/N; unaided / assisted            |         |                         |
| 5b. Paste (site: ____)      | rescued Y/N; unaided / assisted            |         |                         |
| 5c. Paste (site: ____)      | rescued Y/N; unaided / assisted            |         |                         |

Wrap-up notes:
