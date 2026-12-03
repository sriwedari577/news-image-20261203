# EVIDENCE — news-image-20261203, "Thursday 3 December 2026"

Builder session: 3 December 2026, ~00:20–01:00 UTC (07:20–08:00 WIB).
Build method: image drawn programmatically with Python/PIL (flat editorial
illustration, typeset text). No other entry's files were read, copied, or
held. No network calls from the deliverable program.

## REVISER VERIFICATION — 3 December 2026, ~00:42–00:50 UTC (reviser session)

The reviser re-opened every primary page itself (browser.open, crawled
2026-12-03 00:42–00:43 UTC) and re-read the image at full size and at
~300 px. Result: all 4 hero hooks VERIFIED from primary pages (see
revised table below). Two also-on wordings were PROVEN WRONG and were
fixed by repainting only those text blocks with PIL (script in /tmp,
Liberation Sans matching the original; no generator file added to the
repo): (1) flydubai "six a day" — the 3 Dec restart runs 3 daily in the
first week, up to 6 only at the full schedule; the item now reads
"flydubai flights resume today." (2) Mexico "session today" — the
Reuters page verifies only that the occupation continues at least
through Thursday; no General Council session date was verified, so the
item now reads "Electoral institute occupation goes on." The Kharkiv
body was also corrected: "a dozen injured" (13 injured per KHPG) and
"25 died" (reports say "at least 25"; the interior minister quoted 24)
now read "13 injured. At least 25 died across Ukraine". The EVIDENCE
claim that the Katayama–Bessent meeting was "agreed 27 Nov" was
UNSUPPORTED and is withdrawn: the meeting was reported 2 Dec by TV
Asahi/Reuters. The JFK item, flagged weakly verified by the builder,
is now STRONGLY verified from the Port Authority / JFK Millennium
Partners release (Dec 3 opening, $4.2bn, Phase 1). The committee page
gives the Huang hearing location as Hart 216, not Dirksen 106 as
secondary previews said; the image states no room, so no image change
was needed. main.ts fallback fixed: output dir without
MAKEFUN_OUTPUT_DIR is now `/output` (was `out/` next to the file),
proven by an unset-env run writing byte-identical output to
/output/entry.png. Final image: sha256
56583f2642e909430fd066f5d6569895e139c3226fffe77c2a60e2fd3e165b12,
191,443 bytes, 1024x1024, double-run byte-identical (two
MAKEFUN_OUTPUT_DIR runs + the /output fallback run, all the same hash).

## GATE VERDICT — REVISED: PASS / SUBMIT (early edition, verified)

At build time (first ~90 minutes of 3 Dec UTC) the day's news cycle was
dominated by stories first reported 1–2 December. A full 8–12 hero
consensus set for 3 December could NOT be verified. This entry is an
honest early edition: 4 panels whose hooks are dated or scheduled for
3 December and were each reverified by the reviser from a primary page
opened in the reviser session, plus a 6-item "also on" strip whose
unverified wordings were cut, plus a DATE CHECK box naming the
excluded 2 December stories. The builder's recommendation of a
same-day rebuild stands as an option for the main agent/QC, but this
verified early edition passes the date and sheet gates and may be
submitted early; a rebuild is worthwhile only if it measurably beats
this verified set before the 5 December deadline.

## STORY TABLE (stories shown in the image)

| # | Story (as shown) | Date hook (3 Dec 2026) | Named source in image | Primary source / URL | Label |
|---|---|---|---|---|---|
| 1 | HUANG FACES THE SENATE TODAY — Nvidia chief testifies 10:00 ET on chip export controls and China sales; follows 12-hour closed-door House session 1 Dec; Democrats cite $25m ballroom donation | Senate Banking Committee public hearing, Thu 3 Dec, 10:00 ET, Hart 216, Huang sole listed witness | U.S. Senate Banking Committee | Committee hearing page itself, opened by reviser: https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls — "Date: Thursday, December 3, 2026, Time: 10:00 AM, Location: Hart Senate Office Building 216", open/hybrid, witness Mr. Jensen Huang only. 12-hour session + $25m donation per Rep. Meeks' post-session account, 2 Dec (session "about 12 hours" / "nearly 12 hours"; donation $25m, Democrats' citation as worded in image) | CONFIRMED (schedule; no outcome stated) |
| 2 | KHARKIV MOURNS ITS DEAD — day of mourning today; Tuesday strike on bus station, 6 killed, 13 injured; at least 25 died across Ukraine in that wave | Day of Mourning declared for 3 Dec (Kharkiv Human Rights Protection Group); strike itself 2 Dec — dated honestly in the image | BBC, 2 Dec update; Kharkiv rights group | KHPG page opened by reviser: https://khpg.org/en/1608816284 — "killing six people and injuring at least 13. Kharkiv declared 3 December a Day of Mourning." "At least 25" nationwide: ZMINA page opened by reviser (https://zmina.info/en/news-en/russian-attacks-kill-at-least-25-in-kyiv-kharkiv-zaporizhzhia-and-other-cities-on-2-december/) — headline "at least 25", body quotes interior minister at 24; tolls were evolving (17/19/24/25 across reports), hence "at least" wording | REPORTED |
| 3 | INDIA VOTES ON A BIGGER PARLIAMENT — Rajya Sabha votes today on delimitation bill passed 363–166 on 1 Dec; seats to up to 850, a third for women | Vote scheduled Thu 3 Dec; 16-hour debate 2–3 Dec; needs 163 votes | Jagran Josh; Parliament records | Jagran Josh page opened by reviser: https://www.jagranjosh.com/lite/general-knowledge/special-parliament-session-rajya-sabha-debate-delimitation-bill-2026-lok-sabha-voting-updates-1820014356-1 — "electronic voting … takes place on Thursday, December 3", "363" ayes / "166" noes, 33% women's reservation, constitutional ceiling 850 (Lok Sabha 543 → 816 under the 50% expansion) — outcome NOT stated in image | REPORTED |
| 4 | GUKESH MUST WIN GAME 8 — plays White today, trailing Sindarov 2.5–4.5 after 48-move Game 7 draw; needs 5 points from 7 games | Game 8 scheduled Thu 3 Dec, 9:00 ET / 15:00 CET / 19:30 IST | Chess.com | Chess.com page opened by reviser: https://www.chess.com/news/view/2026-fide-world-chess-championship-game-7 — "Game eight is on Thursday, December 3, at 9 a.m. ET / 15:00 CET / 7:30 p.m. IST", score table Gukesh 2.5 / Sindarov 4.5, Game 7 draw Wednesday, winner first to 7.5. The 48-move length and Gukesh-White are NOT stated on that page's extracted text; both verified from Game 7 reports (Borvo/Zamin/Day.uz: draw after 48 moves; Gukesh White in Game 8). "Needs 5 points" = 5 reaches 7.5 outright; 4.5 would force tiebreaks (Borvo) — image wording is the outright figure, outcome NOT stated | REPORTED |

## ALSO-ON STRIP (all dated/scheduled 3 Dec; procedural or minor, not heroes)

1. MEXICO — lawmakers still occupy the electoral institute; occupation continues at least through Thursday. Source: Reuters, 2 Dec, page opened by reviser — https://srnnews.com/mexico-lawmakers-camp-inside-electoral-authority-nationwide-protests-planned/ ("Some had remained inside the building since Monday and said the protest would continue at least through Thursday"). The builder's "General Council session due 3 Dec" was NOT verified on that page and was CUT from the image by the reviser.
2. DUBAI–TEL AVIV — flydubai resumes flights 3 Dec after suspension 30 Sep; announced 26 Nov. Source: flydubai spokesperson via AFP/Reuters + booking-system check, page opened by reviser — https://dubaimetromap.ae/flydubai-dubai-tel-aviv-flights-resume-december-2026/ ("3 daily flights in the first week … up to 6 daily … at the full schedule"). The builder's "six a day" for 3 Dec was WRONG and was CUT by the reviser.
3. AUSTIN — Tesla annual meeting 3 Dec, 3:00pm CT, Gigafactory Texas; SpaceX merger discussion context per reports. Source: Electrek page opened by reviser — https://electrek.co/2026/12/02/tesla-tsla-annual-meeting-denholm-iss-glass-lewis-spacex-merger/ ("The meeting starts at 3 pm CT … at Giga Texas"; Denholm negotiating merger with SpaceX; no merger vote on the ballot).
4. TOKYO — Finance minister Katayama meets US Treasury chief Bessent online 11pm JST on 3 Dec to discuss yen weakness. Source: Reuters, 2 Dec, page opened by reviser — https://kelofm.com/2026/12/02/japans-katayama-to-hold-online-talks-with-us-treasurys-bessent-tv-asahi-says/ (TV Asahi report, "without citing sources"). The builder's "agreed 27 Nov" is withdrawn as unverified.
5. NEW YORK — JFK Terminal 6 ($4.2bn, Phase 1) opens 3 Dec. STRONGLY verified by reviser from the Port Authority / JFK Millennium Partners release, page opened — https://www.prnewswire.com/news-releases/governor-hochul-port-authority-and-jfk-millennium-partners-cut-ribbon-on-new-terminal-6-marking-a-major-milestone-in-the-transformation-of-jfk-international-airport-302954756.html ("The December 3 opening of the new terminal"; "$4.2 billion Terminal 6"; Phase 1, first five of ten gates).
6. WASHINGTON — Epstein-files bill awaits the President's signature after Senate passage 2 Dec (House 419–4 on 1 Dec). Source: NPR, 2 Dec, page opened by reviser — https://www.wncw.org/2026-12-02/second-epstein-transparency-bill-heads-to-trump-after-a-unanimous-senate-vote ("The Senate passed the bill unanimously on Wednesday, a day after the House voted 419-4 … Now, the bill goes to President Trump's desk").

## CUT STORIES (considered, excluded — also named in the image DATE CHECK box)

All cut because their primary date is 1–2 Dec 2026, not 3 Dec, and
relabelling them would break the date gate:

1. Kyiv / German embassy strikes (BBC 2 Dec 16:31 GMT) — 25 killed, 90+ injured; embassy facade damaged.
2. Kharkiv bus-station strike as a 3 Dec event (2 Dec morning) — used only via the 3 Dec Day of Mourning.
3. Mauritania migrant boat (BBC 1 Dec; IOM statement 2 Dec) — conflicting tolls (50 / 100+ / 224 feared dead); CLAIM-level. URLs: https://www.bbc.com/news/articles/cqkg7d1z4yv1o ; https://reliefweb.int/report/mauritania/more-100-feared-dead-shipwreck-coast-mauritania-iom-urges-stronger-cooperation
4. New Jersey shootings (began 1 Dec 23:56 EST; reported 2 Dec).
5. Epstein Files Transparency Act II, Senate passage (2 Dec) — kept only as dated also-on item.
6. India delimitation, Lok Sabha passage (1 Dec) — kept only as background to the 3 Dec Rajya Sabha vote.
7. Bougainville independence vote, PNG Parliament 81–25 against (2 Dec).
8. Cape Town 122 bodies / funeral fraud (police confirmation 2 Dec).
9. US Supreme Court AR-15 ban arguments (2 Dec).
10. Chile French athletes freed (2 Dec).
11. John Wayne Airport renaming vote (1 Dec; Trump reaction 2 Dec).
12. Chess Game 7 (2 Dec) — kept only as background to Game 8.
13. US Air Force Cloud One breach (27/30 Nov; follow-ups 2 Dec).
14. Gaza winter storm / flooded tents (Save the Children statement 2 Dec; ~20,000 tents) — https://www.savethechildren.net/news/second-deadly-storm-hits-gaza-children-face-growing-risk-flooding-disease-attacks
15. Kim Jong Un–Xi Jinping Beijing talks (1–2 Dec).
16. UN Lebanon war-crimes report (1 Dec; Türk briefing 2 Dec) — https://www.ohchr.org/en/press-releases/2026/12/lebanon-un-human-rights-report-charges-war-crimes-and-crimes-against-humanity-in-israel-s-conflict-with-hezbollah
17. Estonia–Russia border closure (closed 1 Dec).
18. Swimming world records, Beijing (2 Dec) — https://wtbx.com/2026/12/02/swimming-coetze-shatters-world-record-as-first-man-to-go-under-48-seconds-in-100m-backstroke/
19. EU shadow-fleet boarding, Soufia 1 (boarding 1 Dec; statement 2 Dec) — https://eunavfor.eu/news/flag-verification-boarding-conducted-operation-atalanta-forces
20. Sarkozy appeal upheld (30 Nov); UNESCO Ka'ak Al-Quds listing (2 Dec); Tusk/Pegasus claim (2 Dec); Maduro immunity filings (30 Nov–1 Dec); GTA VI (released 19 Nov; 3 Dec dates on reprints are republication dates); Malaysia sues Google (25 Nov); Lithuania/Kaliningrad troop announcement (1 Dec) — https://baltic-monitor.com/en/issues/2026-12-02/ ; Australia GDP release (2 Dec 11:30 AEDT) — https://www.abs.gov.au/statistics/economy/national-accounts/australian-national-accounts-national-income-expenditure-and-product/sep-2026 ; NBU inflation forecast (5/11 Nov) — https://finliteracy.bank.gov.ua/en/news/all/inflyatsiya-prishvidshitsya-do-kintsya-2026-roku-ale-vje-u-2027-rotsi-povernetsya-na-trayektoriyu-znijennya--inflyatsiyniy-zvit

## CONTACT-SHEET + FRESH-READER CHECKS

- Full-size (1024x1024) visual read: all text inside panel bounds (asserted
  programmatically during generation); no overlaps; no garbled text.
- ~300 px contact-sheet simulation: masthead date, all 4 headlines, all 4
  scenes (hearing room, red bus + candles, parliament chamber, chessboard),
  the ALSO ON title, and the DATE CHECK title are legible. Body text and
  also-on items are not individually legible at 300 px (expected for a
  dense front page); the headlines + scenes carry the sheet.
- Fresh-reader retell from the image alone, full size: 24/24 elements
  retold (date, early-edition flag, all 4 headlines + their numbers,
  sources, labels, all 6 also-on items, DATE CHECK exclusions and reason).
  At 300 px: 14/24 elements retold.
- Fixes made during the build: masthead title auto-fit (was clipping);
  hero/mid text overflowed panel bounds in v1 — bodies shortened, scene
  heights reduced, layout asserted; "ballroom donation" wording added to
  the Huang panel for clarity.

## TECHNICAL VERIFICATION (double run, reviser re-run)

- Command (twice, different output dirs):
  `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
- Run 1 and run 2 outputs: byte-identical, and identical again to a
  third run with MAKEFUN_OUTPUT_DIR unset (fallback `/output`, proven
  3 Dec 00:49 UTC in this sandbox).
- sha256 (entry.png after reviser edits):
  `56583f2642e909430fd066f5d6569895e139c3226fffe77c2a60e2fd3e165b12`
- Size: 191,443 bytes (limit 1,048,576) — PASS.
- Dimensions: 1024x1024 PNG, valid header/IHDR — PASS.
- Program reads only the adjacent `entry.png`; no network; no environment
  secret is read (only `MAKEFUN_OUTPUT_DIR`, the documented output-dir
  variable); no eval/Function/vm/child_process/fetch in main.ts.
  Fallback output dir is now `/output` when MAKEFUN_OUTPUT_DIR is unset
  (reviser fix of a proven defect: it was `out/` next to the file).
- `main.ts` was written in 2 steps (initial write + revision edit adding
  PNG header/dimension validation), in the builder's own words, not copied
  from the kit starter. The reviser changed only the fallback line.
- Reviser contact-sheet re-check: full-size read 24/24 elements retold;
  ~300 px read: masthead date, early-edition flag, all 4 headlines, both
  scoreboards (363–166, 2.5–4.5), all 4 scenes, ALSO ON title and DATE
  CHECK title legible; body text and individual also-on items not
  legible at 300 px (as in the builder's check; headlines + scenes carry
  the sheet).

## REMAINING CAVEATS FOR QC / MAIN AGENT

1. All hooks reverified by the reviser from primary pages opened in
   the reviser session (see table + also-on list). Two second-order
   details rest on reputable Game 7 reports rather than the Chess.com
   page's extracted text: the 48-move length and Gukesh playing White.
2. The entry remains an early edition (4 heroes, schedule-heavy). A
   same-day rebuild is worthwhile only if it measurably beats this
   verified set; do not rebuild merely to add count.
3. Known minor visual defects left as-is (fixing would risk worse
   damage): the Kharkiv bus wheel grazes the top of one letter of the
   "UKRAINE • REPORTED" dateline (text fully readable); the chessboard
   is small at full size and a small checkered square at 300 px (still
   recognisable as a chess scene with two players + scorebox).
4. The Kharkiv panel's strike details are 2 Dec and are labelled as
   such; do not let any revision drop the "STRIKE 2 DEC, MOURNING 3 DEC"
   chip. Do not reintroduce "six a day", "session today", or the
   "agreed 27 Nov" Katayama claim.
