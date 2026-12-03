# Validated Learning 3 — Michael Peterson (IS 581)

**Product:** c3nsor (Chrome extension + Try it page)  
**Round:** VL3 · **Due:** Sat Dec 5, 2026, 11:59 PM  
**Live Try it:** https://michael-peterson.com/IS-581/try.html  
**Extension install:** https://michael-peterson.com/IS-581/extension.html#install  
**Extension version tested:** 0.1.5 (sign-up / cookie alert panel, time-saved counter, paste fallback)

> Fill every blank with real session data. Leave a blank as "not collected" rather than estimating. Delete this note before submitting.

---

## 1. MVP / what changed since VL2

### VL2 recap

VL2 added the quiet red toolbar badge and tested it with a first set of testers: _fill in one line from your VL2 write-up, for example how many noticed the badge and what you learned_. The VL2 tweak list named five user-facing changes. I picked three for this round and left two for later.

### What VL3 shipped (product update)

1. **Sign-up / cookie-consent alert panel.** With **Turn on red alerts** on, c3nsor checks each page you load. If the site's policy matches checkpoints **and** the page looks like a sign-up form or shows a cookie-consent banner, a small panel appears in the bottom-right corner ("Before you sign up" or "Before you accept cookies") with the match count, up to two plain-English highlights, and a Dismiss button. Dismissing it keeps it away on that site for the browser session. It never appears on ordinary pages or login-only forms, and it can be turned off in the popup.
2. **Time-saved counter in the popup.** One line at the top of the popup: "About X min of reading saved across N sites (estimate)". It uses a fixed estimate of about 2 minutes saved per site (150 s manual read minus 15 s with c3nsor). It stores only a number and a start date on the device, never which sites, and can be hidden or reset.
3. **Manual policy paste fallback.** When automatic discovery fails, the popup offers **Policy not found? Paste the policy text**. The text is analyzed on the device with the same rules and never sent anywhere.

### Privacy and safety choices

- No new network requests, no telemetry. The panel and counter run locally.
- The panel is built from text nodes in a shadow root (no HTML injection of page or policy text). Its only message to the extension is a "dismissed" signal with no data; the host is read from the browser, not from the page.
- Counter dedupe uses session storage that clears when the browser closes.

### Still deferred (from the VL2 list)

- _Fill in the two tweaks you did not build, for example better policy discovery and market research on the "before you sign up" pitch._

---

## 2. Data collected to measure success

Each session ran about 15 minutes ([`testing/VL3_SESSION_SCRIPT.md`](../testing/VL3_SESSION_SCRIPT.md)).

| Metric                           | How collected                                                                                                      | Target                                          |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| **Alert panel: noticed**         | Moderator observes whether the tester notices the panel before any hint (Y/N)                                      | Most testers notice                             |
| **Alert panel: behavior change** | Moderator records what the tester did next (declined cookies, guest checkout, opened policy, left)                 | At least 1 tester changes behavior              |
| **Alert panel: annoyance**       | Tester rates 1 (not at all) to 5 (very)                                                                            | Median at most 2                                |
| **Counter: intent to use**       | Tester rates likelihood to keep using c3nsor 1 to 5 with the counter visible and with it hidden (order alternates) | At least 4 of 5 testers rate 4+ with it visible |
| **Paste fallback: rescue rate**  | Success (Y/N) on 3 sites where automatic discovery fails                                                           | 3 of 3 sites rescued per tester                 |
| **Paste fallback: time**         | Stopwatch from naming the site to five checkpoints (cap 90 s)                                                      | Median at most 60 s                             |
| **Time saved (kept from VL2)**   | Manual read plus 3 questions versus extension on a rotated site                                                    | Median at least 60 s saved                      |
| **Time to first result (kept)**  | Seconds from toolbar click to five checkpoints                                                                     | Median at most 60 s                             |

Core questions (same as VL1 and VL2):

1. Does this site sell your data?
2. Can you opt out or delete your data? How?
3. Who does this site share your data with? Name one.

---

## 3. Process used to test

1. Moderated 15-minute video-call sessions on Chrome (laptop or desktop). Testers installed the extension and clicked **Turn on red alerts** beforehand.
2. Task order: manual read (time-saved baseline), extension on the other rotation site, sign-up / cookie panel on a real site, counter visible versus hidden, paste fallback on three hard sites. Then a 3-minute survey ([`testing/survey.md`](../testing/survey.md), questions 19 to 21).
3. The moderator did not mention the panel, counter, or paste box beforehand.
4. Counter order alternated by tester (visible-first for odd IDs, hidden-first for even IDs) to limit order bias.
5. One row per tester in [`testing/results-log.csv`](../testing/results-log.csv), using tester IDs only.

**Time-saved rotation sites:** duckduckgo.com and wikipedia.org (Rotations A and B).  
**Paste-fallback sites (automatic discovery failed on each before testing):** 1. _fill_ 2. _fill_ 3. _fill_  
**Panel test sites:** _fill_

---

## 4. Who I tested with

**Requirement for a 5:** 3 or more actual potential customers. Friends and family do not count; 1 to 3 actual customers or 3 or more friends or family cap the grade at 4.5.

| ID  | Who (initials, role) | How I know them                         | Why a real customer              | Chrome laptop |
| --- | -------------------- | --------------------------------------- | -------------------------------- | ------------- |
| T1  | _fill_               | _e.g. Brevium coworker, different team_ | _e.g. signs up for SaaS monthly_ | Y / N         |
| T2  | _fill_               | _fill_                                  | _fill_                           | Y / N         |
| T3  | _fill_               | _fill_                                  | _fill_                           | Y / N         |
| T4  | _fill (optional)_    | _fill_                                  | _fill_                           | Y / N         |

- Not close friends, family, or team members: **_Yes / No_**
- Tested in VL2 as well (not counted toward the three): _list IDs or "none"_

---

## 5. Results (paste real numbers after sessions)

### Alert panel

| Tester     | Site | Panel type (consent / sign-up) | Noticed before hint (Y/N) | What they did | Annoyance 1 to 5 |
| ---------- | ---- | ------------------------------ | ------------------------- | ------------- | ---------------- |
| T1         |      |                                |                           |               |                  |
| T2         |      |                                |                           |               |                  |
| T3         |      |                                |                           |               |                  |
| **Result** |      |                                | _x of y noticed_          | _x changed_   | _median_         |

### Time-saved counter

| Tester     | Order         | Intent with counter visible (1 to 5) | Intent with counter hidden (1 to 5) | Difference |
| ---------- | ------------- | ------------------------------------ | ----------------------------------- | ---------- |
| T1         | visible-first |                                      |                                     |            |
| T2         | hidden-first  |                                      |                                     |            |
| T3         | visible-first |                                      |                                     |            |
| **Result** |               | _x of y rated 4+_                    | _x of y rated 4+_                   | _median_   |

The counter is an estimate (about 2 minutes saved per site). My measured manual-read median was ___ s versus the 150 s the counter assumes.

### Paste fallback

| Tester     | Site 1 (ok / seconds) | Site 2 (ok / seconds) | Site 3 (ok / seconds) | Median seconds | Opened paste box unaided (x of 3) |
| ---------- | --------------------- | --------------------- | --------------------- | -------------- | --------------------------------- |
| T1         |                       |                       |                       |                |                                   |
| T2         |                       |                       |                       |                |                                   |
| T3         |                       |                       |                       |                |                                   |
| **Result** | _x of y rescued_      |                       |                       | _overall_      |                                   |

### Time saved and time to first result (kept from VL2)

| Tester     | Manual site | Manual (s) | Extension site | Extension (s) | Seconds saved | Correct manual /3 | Correct extension /3 | Click-to-result (s) |
| ---------- | ----------- | ---------- | -------------- | ------------- | ------------- | ----------------- | -------------------- | ------------------- |
| T1         |             |            |                |               |               |                   |                      |                     |
| T2         |             |            |                |               |               |                   |                      |                     |
| T3         |             |            |                |               |               |                   |                      |                     |
| **Median** |             |            |                |               |               |                   |                      |                     |

Compared with VL2: time saved median was ___ s (VL2: ___ s); click-to-result median was ___ s (VL2: ___ s).

### Results versus targets

| Metric                        | Target                | Result | Met? |
| ----------------------------- | --------------------- | ------ | ---- |
| Panel noticed                 | Most testers          |        |      |
| Panel behavior change         | At least 1 tester     |        |      |
| Panel annoyance (median)      | At most 2             |        |      |
| Counter intent, visible       | At least 4 of 5 at 4+ |        |      |
| Paste fallback rescue         | 3 of 3 sites          |        |      |
| Paste fallback time (median)  | At most 60 s          |        |      |
| Time saved (median)           | At least 60 s         |        |      |
| Time to first result (median) | At most 60 s          |        |      |

---

## 6. Key learnings (tie each to a metric plus evidence)

1. **_Learning_** — Metric: _alert panel_ — Evidence: _e.g. "2 of 3 noticed the panel before any hint; one declined cookies"; short quote_ — Meaning: _…_
2. **_Learning_** — Metric: _counter_ — Evidence: _…_ — Meaning: _…_
3. **_Learning_** — Metric: _paste fallback_ — Evidence: _…_ — Meaning: _…_
4. **_Learning_** — Metric: _time saved or time to first result_ — Evidence: _…_ — Meaning: _…_

Prompts: Did the panel change what anyone did, or was it dismissed? Did the counter raise intent, or was it a gimmick? Did people find the paste box without help? Did the numbers match VL2?

---

## 7. Tweaks next

| Priority | Problem          | Evidence        | Change | Effort  |
| -------- | ---------------- | --------------- | ------ | ------- |
| 1        | _from learnings_ | _session notes_ | _fill_ | _S/M/L_ |
| 2        | _fill_           | _fill_          | _fill_ | _fill_  |
| 3        | _fill_           | _fill_          | _fill_ | _fill_  |

**Not changing next round:** full tracker blocking and the landing-page "High risk" vision (roadmap, not MVP).

---

## Submit checklist

- [ ] At least 3 moderated sessions with real customers logged in `results-log.csv`
- [ ] Every blank in sections 3 to 7 filled with real numbers
- [ ] Tester-eligibility box in section 4 confirmed
- [ ] Counter described as an estimate
- [ ] Export or copy this document to PDF or Google Doc
- [ ] Upload to Canvas before Sat Dec 5, 11:59 PM
