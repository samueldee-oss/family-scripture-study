# The Covenant Path — Planning & Decisions Tracker

(Formerly "Bea's Temple Path.")

Temple recommend (and Temple & Priesthood Preparation) game for 11-year-olds.
Separate from the weekly Come, Follow Me games and the Scripture Trail hub.
Last updated: Dec 5, 2026 (shared baptism questions + temple stretch).

- **Live game (private artifact):** https://claude.ai/artifact/YGAxz1LZES27Bu56KwBMoM
  (slug `fd2998a6-d677-4d3c-baab-ccd2b41c2ec0`)
- **Repo:** `samueldee-oss/family-scripture-study`, folder `covenant-path/` (game, this tracker, and
  `tools/` to rebuild). Parallel to the Scripture Trail but **not linked from that app** (parent decision
  Dec 5): not in the hub's `WEEKS`, not in `sw.js`; shared by its own link.
- **Audience:** John (11) first; may be shared with John's Primary class, so parents should be able to see
  where every reading came from and why.

---

## 1. Ground rules (parent decisions)

1. **Readings the Church cites come first.** Anything added must be reviewed and approved by the parent,
   with a stated reason, so the parent can say "I selected these with Claude's help."
2. **Doctrinal wording follows the Articles of Faith:** "God, the Eternal Father, and … His Son, Jesus Christ,
   and … the Holy Ghost" (AoF 1); "the Atonement of Christ" (AoF 3). Never let a question's answer imply
   Heavenly Father atoned (see the Q2 fix below).
3. **Readings stay short.** Focus on a few portions (JS–H 1:10–25 was "way too long").
4. **Scripture text is never typed by hand.** It's injected by script from public-domain files
   (KJV: `thiagobodruk/bible`; Book of Mormon / D&C / Pearl of Great Price: `bcbooks/scriptures-json`).
   Each reading has a Gospel Library link so it can be compared.
5. **Interview questions are shown in simple, paraphrased words** with a link to the Church page
   (not copied word-for-word).
6. **Bea the honeybee 🐝** represents people who *serve* in the temple, not kids preparing. The temple is
   a beehive of activity, but instead of making honey, people do sacred ordinances for the dead; kids are
   preparing to become "bees" in the temple. Home line: "Bees are busy workers, like the people who serve
   in the temple. Follow the path to join them!" Bea stays at the temple; 👣 footprints show the player's
   progress.

## 2. Modes

| | 🦅 Big Kids (default) | 🐣 Little Kids |
|---|---|---|
| Questions | Same temple questions | Same temple questions (not baptism questions) |
| Wording | "Get ready for your temple recommend interview" | "Someday you'll go to the temple too" |
| Reading | Full readings in short gated parts, a question after each part | Indigo (easy) verses **plus the full key verse**, which a grown-up can read; one "We read it out loud!" button |
| Checkpoint | Question from the reading (`mid`) | Question from the key verse or lesson (`midL`) |
| Game | Timer, 3 lives, penalties | No timer or penalties (still visible feedback) |

Indigo rule (strict): about 20 words or fewer, mostly sight words, no hard words or long names; fine if a
level has none. Current indigo verses: Matt 3:17; Ps 24:1, 24:3; D&C 42:41; Matt 6:3, 6:4; D&C 119:3;
D&C 89:7, 89:9.

## 2b. Covenant Path structure (parent decisions, Dec 5 evening) — supersedes the Modes table above where they differ

- **Idea:** interview preparation is similar for baptism and for the temple, so the path has shared questions
  everyone studies, plus questions only for kids getting ready for the temple (the way the Handbook leaves
  some temple questions out for youth).
- **🐣 Little Kids = the baptism path.** Dove 🕊️ guide; only the 8 shared questions; the banner path ends at
  "Baptism" with the temple faded ("Someday: the temple"). Wording: "Getting ready for baptism, think about
  this"; interview practice says "Talk about it in your own words. What are you already doing that helps?"
- **🦅 Big Kids = the whole path.** They review all the shared questions first (with full readings), then
  the temple stretch, ending at the temple with Bea 🐝.
- **Order:** shared Q1, Q2, Q3, Q4, Q6, Q8, Q9, Q10 → temple stretch A (What is the temple?), B (One body,
  many members), C (all 13 questions) → Q5, Q7, Q11, Q12, Q13. Question numbers stay the official ones.
- **Temple-only questions:** Q5 moral cleanliness, Q7 contrary teachings, Q11 Word of Wisdom (parent moved it
  to the temple side), Q12 repentance/bishop, Q13 worthy to enter.
- **Baptism is a covenant, not a cleansing — no washing/cleaning metaphors in little-kid baptism content.**
  Children under eight are not accountable (Moroni 8), so they shouldn't think of baptism as being for their
  repentance; they're there to make a covenant. Supporting source the parent shared: Church Newsroom,
  "Beloved Children's Song Updated to Teach Gospel Truths with Clarity" (announced Dec 20, 2025): in
  "When I Am Baptized," the line about wrongs being washed away was changed to choosing the Savior's way;
  President Susan H. Porter: "Water does not wash away sin. It is a symbol," and baptism is a covenant with
  Heavenly Father. (That page itself doesn't discuss the age of accountability; that comes from Moroni 8 and
  the Handbook.) Audit Dec 5: AoF 13 word help changed from "chaste = morally clean" to "keeping God's laws
  about how we treat our bodies"; Q2's flowers are about the Resurrection, not cleansing; the "unspotted =
  clean" word help (D&C 59:9) is only in a Big Kids reading.
- Progress is stored by level id under `covenant-path-v3` (earlier progress starts over). The journal is now
  the "Covenant Path Journal."
- Q12 stays temple-only (parent decision Dec 5). Baptism preparation for these children focuses on the
  covenant; the sacrament prayers (D&C 20:77, 79) are a good reference. They will learn repentance with time.
- **Sacrament prayers are the reference for our promises (parent decision Dec 5).** Anywhere the baptism
  preparation mentions what we promise, use the sacrament prayer's words (D&C 20:77): take upon us the name
  of Jesus Christ, always remember Him, keep His commandments; God's promise: always have His Spirit to be
  with us. Applied to: the Little Kids intro, the Little Kids "reached baptism" message, and Q8's set-up
  (the sacrament renews these promises). No separate "Covenant I Make" level.
- **Mosiah 18:8–10 is also a reference for the baptismal covenant (parent decision Dec 5):** bear one another's
  burdens, mourn with those that mourn, comfort those that stand in need of comfort, stand as witnesses of God;
  a covenant to serve Him and keep His commandments, and He pours out His Spirit. Framed (parent's wording) as **things we do to show we remember Jesus' example**, after the
  sacrament-prayer promises. Used in the Little Kids intro (with a Gospel Library link) and the Little Kids finish
  message. Q8 keeps only the sacrament prayer, since it's
  about the sacrament.

## 2c. Baptism stretch opening levels (parent decisions Dec 6)

The Baptism stretch opens with three levels on what children need to understand at baptism: (1) the covenant,
(2) the gift of the Holy Ghost, (3) membership in the Church. Same readings for Little and Big Kids (no
separate big-kid verses). Framing follows the parent's baptism talk: baptism is like being born, the start of
a new life; "Even Jesus was baptized. He didn't need to be cleaned"; a promise and a team; the sacrament is a
reminder, not a new baptism. No washing/cleansing language.

| Level | Readings | Key verse | Game |
|---|---|---|---|
| Following Jesus: The Covenant I Make | D&C 20:77 (first, per parent); Matt 3:13–15; 2 Ne 31:7, 9–10 (starts at v.7 to skip v.5's "we, being unholy"); Mosiah 18:8–10 | **The whole of D&C 20:77** (parent: kids should have this long one well memorized), 14 pieces | Sort: 🙋 I promise / 🤝 I show I remember Jesus' example / 🕊️ Heavenly Father promises |
| Born of the Spirit: The Gift of the Holy Ghost | John 3:3–5; Acts 8:14–17; 2 Ne 32:5 + Moroni 10:5 | 2 Ne 32:5 (part) | Catch the Holy Ghost's gifts 🕊️ 💡 🤗 |
| Belonging to the Church of Jesus Christ | Mosiah 18:17; Mosiah 18:21; Moroni 6:5–6 | Mosiah 18:21 (part) | Gather sheep 🐑 into the fold, avoid 🐺 (big) |

Not used (cleansing/remission wording): AoF 4, Moroni 6:4, D&C 20:37, Moroni 8:11, Moses 6:59, 2 Ne 31:17,
Alma 7:14, Moroni 8:25–26. Romans 6:4 and Moses 6:60 were offered and declined (no big-kid-only verses).
New indigo verses: Acts 8:15, 8:17; Moroni 10:5; Moroni 6:6. Path is now 11 cards for Little Kids, 19 for Big Kids.

**Little Kids home text shortened (parent, Dec 6):** subtitle "Read it. Learn it. Then play it." and intro
"🕊️ Baptism is a covenant with Heavenly Father. The dove will guide you there." The covenant's promises
(D&C 20:77, Mosiah 18:8–10) are now taught in the "Covenant I Make" level instead of the intro.
**Big Kids home text shortened to match (parent, Dec 6):** subtitle "Read it. Learn it. Then play it." and intro
"🐝 From baptism to the temple. Bea is your guide: bees work together like the Church and serve busily, like
temple workers."

## 2d. Priesthood level reframed: service *and* authority (parent decisions Dec 6)

Retitled "Priesthood: Leading the Lord's Way." Parent: priesthood authority is service-oriented, but rank and
legitimacy must not be removed — it's key to women's role, through organizations. Leadership and service can be
in tension, and both are true; the key ingredients are **service** and **leading by persuasion and revelation**.
- Set-up now opens with the Handbook framing ("Priesthood power is God's power, which He uses to bless His
  children," GH 3.6; keys = "the authority to direct the use of the priesthood on behalf of God's children,"
  GH 3.4.1), keeps keys / offices / set-apart callings, and adds "never by force."
- New reading: **D&C 121:36, 39, 41–42** (v.39 "unrighteous dominion" included per parent). New key verse:
  **D&C 121:41**. Halfway question now asks about v.39.
- Game: sort each leader's action (each names a real calling: bishop, deacons quorum president, age-group
  president) into 🤝 Serving / 💬 Persuading with love / 🙏 Seeking revelation.
- Gemini's leader quotes (McKay, Joseph F. Smith, Uchtdorf) not used: not verified against original sources.

## 2e. Doctrinal clarity review → tone-safe additions (parent approved Dec 6)

Parent's design review: show how the restored gospel brings doctrinal clarity, without changing the game's
positive tone (no naming other churches or creeds). Added only the "tone-safe" items:
| Level | Added |
|---|---|
| Baptism A (Covenant) | Matthew 25:35–36, 40 alongside Mosiah 18:8–10 (serving "the least of these") |
| Baptism B (Holy Ghost) | Set-up line: "constant companion" (D&C 121:46) |
| Baptism C (Church) | D&C 1:30 ("the only true and living church") with Mosiah 18:17 |
| Q1 Godhead | Set-up line: two Personages in the First Vision (JS–H 1:17) |
| Q3 Restoration | Set-up line: "God still speaks to His children" |
| Q4 Sustaining | Set-up line: common consent (D&C 26:2) |
| Q5 Moral cleanliness | New part: 1 Corinthians 6:19–20 (body as temple of the Holy Ghost); modesty line in set-up |
| Q6 Seen/unseen | Micah 6:8 (do justly, love mercy, walk humbly) with 1 Samuel 16 |
| Q10 Tithing | Set-up line: bishop and local leaders serve without pay |
| Temple A | New part: D&C 137:7–8 (those who died without the gospel) |
| Temple B (Priesthood) | New part: Matthew 25:34–40 |
Deliberately NOT added (would change tone): D&C 130:22, JS–H 1:19, Moroni 8 vs. infant baptism, naming creeds or
churches, grace-vs-works debate, comparisons on confession, paid clergy, Sabbath day, food laws, women's ordination.

## 3. Current levels (built and approved)

Each level = interview question in simple words + link → **Read together** → **Lesson** (talk questions,
key-verse builder, interview practice) → **Game** with a halfway checkpoint.
"Cited" = cited on the Church's "Know the Temple Recommend Questions" page for that question.

| # | Topic | Readings | Key verse | Game |
|---|---|---|---|---|
| 1 | Godhead | Page cites none. Added: Matt 3:16–17; John 3:16–17; John 14:26–27 | John 3:16 | Sort cards: Heavenly Father / Jesus Christ / Holy Ghost |
| 2 | Atonement | Cited: 2 Ne 9:10; Alma 40:23; Alma 42:15. Added: Alma 7:11–13 | Alma 42:15 | Restore wilted flowers 🥀→🌷 |
| 3 | Restoration | Cited JS–H 1:10–25; shown: 1:11, 1:15–17, 1:25 | JS–H 1:17 | Clear darkness from the grove → pillar of light |
| 4 | Sustaining | Page cites none. Added: Ex 17:8–13; D&C 1:37–38 | D&C 1:38 | Aaron & Hur hold up Moses's arms |
| 5 | Moral cleanliness | Cited: D&C 42:41 (+42:40). Added: Ps 24:1–5; D&C 121:45–46 | Ps 24:3–4 | Climb the hill of the Lord (lanes) |
| 6 | Private & public life | Page cites none. Added: Matt 6:1–6; 1 Sam 16:6–7 | 1 Sam 16:7 | Doors: secret good deeds, avoid 📣 |
| 7 | Contrary teachings | Cited: D&C 88:79 (+77–78). Added: AoF 1:11; Mosiah 27:8–10; Mosiah 27:32–36 | Mosiah 27:36 | Travel with Alma & sons of Mosiah: 🙋→💡, 💔→💖, avoid 💬 flattery |
| 8 | Sabbath | Cited: Num 15:32–35; Matt 5:17; D&C 59:16 (+59:9–10). Added: Isa 58:13–14 | Isa 58:13 | Tap Sabbath delights, avoid 🛒 |
| 9 | Honesty | Page cites none. Added: AoF 1:13; Alma 53:20–21 | AoF 1:13 | Sort: honest / not honest |
| 10 | Tithing | Cited: Gen 14:18–20; Mal 3:8–12; D&C 119:3–4 | Mal 3:10 | Tap only every 10th (glowing) coin; windows of heaven open |
| 11 | Word of Wisdom | Cited all of D&C 89; shown 89:3–4, 5–9, 10–13; promises (89:20) in the set-up only | D&C 89:4 | Run and not be weary (lanes) |

### Why each added reading was chosen
- **Q1:** Matt 3: all three members of the Godhead at Jesus's baptism. John 3: the Father's love, the Son
  sent to save. John 14: the Holy Ghost as Comforter and teacher.
- **Q2:** Alma 7:11–13: Jesus took on our sins *and* pains, so He knows how to help us.
- **Q4:** Ex 17: Aaron and Hur hold up the prophet's hands ("sustaining is more than raising your hand").
  D&C 1:38: the servants' voice is the Lord's voice.
- **Q5:** Ps 24: clean hands and a pure heart to stand in the Lord's holy place. D&C 121:45–46: virtuous
  thoughts and the Holy Ghost as companion.
- **Q6:** Matt 6: give and pray in secret; the Father sees in secret. 1 Sam 16:7: the Lord looks on the heart.
- **Q7:** AoF 11: respect how others worship (the page says this question doesn't mean avoiding people of other
  faiths). Mosiah 27:8–10: Alma's flattery, "contrary to the commandments of God" (what the question warns
  against). Mosiah 27:32–36: after conversion they used their voices to publish truth and repair the harm
  (the "support the truth wherever your voice is heard" half).
- **Q8:** Isa 58:13–14: "call the sabbath a delight."
- **Q9:** AoF 13: "we believe in being honest." Alma 53:20–21: the young warriors were "true at all times."

### Removed during review
Exodus 20:8–11 (Q8); Alma 27:27 and Luke 19:1–10 (Q9); D&C 89:18–21 as reading (Q11); Ephesians 4:14–15
(Q7: v.14 could read as calling other faiths tricks); JS–H 1:10, 12–14, 18–24 (Q3: too long).

### Doctrinal fixes made (Dec 5)
- Q2 part 3 once asked "Who atones for the sins of the world?" → "God himself" (Alma 42:15). Now asks which
  member of the Godhead atoned → **Jesus Christ, the Son of God** (answerable from Alma 7:13). Word help:
  "God himself = Jesus Christ, the Son of God."
- Q2 word help now defines the Atonement as Jesus Christ's suffering in Gethsemane and on the cross, His
  death, and His Resurrection.
- Q2 set-up no longer splits "Savior" (death) vs "Redeemer" (sin); both titles cover both.
- Q2 BIG talk question now uses Article of Faith 3.
- Q4 interview line includes "prophet, seer, and revelator."

## 4. Verified facts from official sources

- **Question list:** General Handbook 26.4.1 has 16 questions; there is **no separate youth set**. Youth skip
  Q12 (former-spouse obligations); unendowed members skip Q13–14 (covenants, garment). Leaders may adapt
  wording to age but "should not add or remove any requirements" (26.4). That leaves **13 youth questions**,
  as listed in the appendix of *For the Strength of Youth* (2022).
  https://www.churchofjesuschrist.org/study/manual/general-handbook/26-temple-recommends?lang=eng
- **Parents can come:** the Church's "Temple Recommend Questions for Youth" handout says youth can ask the
  bishop anything and can have a parent come with them. Handbook: the person interviewed "may invite a
  parent or another adult to be present" (26.3.1).
- **"Striving," not perfection:** the Handbook describes recommends for those "spiritually prepared and
  striving to live the Lord's standards" (26.4). Use "striving," not the phrase "effort, not perfection."
- **When youth can go:** young women and ordained young men can receive temple recommends beginning January
  of the year they turn 12, to do proxy baptisms and confirmations for those who have died (parents,
  grandparents, siblings, aunts, uncles, cousins, others). The font rests on twelve oxen representing the
  twelve tribes of Israel.
  https://www.churchofjesuschrist.org/temples/what-is-proxy-baptism?lang=eng
- **Temple and Priesthood Preparation meeting:** held each year for 11-year-old boys and girls together,
  parents invited. Listed resources include General Handbook chapter 3 ("Priesthood Principles") and
  D&C 20:38–60.
  https://www.churchofjesuschrist.org/callings/primary/temple-and-priesthood-preparation?lang=eng
- **Deacons (parent decision Dec 5: priesthood content covers deacons only, the office 11-year-old boys
  receive; no teacher, priest or elder duties).** Scripture text checked from the source files:
  D&C 20:57 (the teacher "is to be assisted always … by the deacons"); 20:58 (deacons don't baptize,
  administer the sacrament, or lay on hands); 20:59 (they "warn, expound, exhort, and teach, and invite all
  to come unto Christ"); D&C 107:85 (the deacons quorum president presides over twelve deacons, sits in
  council with them, and teaches them their duty). Note: passing the sacrament is a deacon duty taught in
  Church materials, not stated in these verses — don't attribute it to D&C 20.
- **Young Women class presidencies (parent decision Dec 5):** Level B pairs the deacons quorum president
  (D&C 107:85) with the Young Women class presidency, so girls see that even though D&C 20 and 107 only
  describe deacons, the real organization of the Church gives them a presidency too. Source is the
  General Handbook, not scripture — say so in the game. Class presidency members are set apart under the
  bishop's keys and serve with delegated priesthood authority (verified in "Young Women and the
  Priesthood," FSY Aug 2021). **Checked General Handbook ch. 11 (Dec 5):** young women join "beginning in
  January of the year they turn 12" (11.1.3); groups are now **age-groups** (Builders of Faith from 12,
  Messengers of Hope from 14, Gatherers of Light from 16), not "classes"; each age-group has a called
  president and, where possible, counselors and a secretary (11.1.3.4); a bishopric member calls the
  president, parents give permission first, and the bishop or an assigned counselor sets them apart
  (11.3.4.1); the presidency leads the young women in God's work, gets to know and serves each young woman,
  plans Sunday meetings and activities, holds presidency meetings, and serves on the ward youth council
  (11.3.4.2–4). Use "age-group presidency," not "class presidency."
- **Church-cited support for Q12/Q13 readings:** the repentance section of *For the Strength of Youth*
  (2022) cites Mosiah 26:30, Moroni 10:32, D&C 58:42–43, Ether 12:27, Moroni 6:8 and D&C 1:32.
- **Priesthood authority for women (verified):** Dallin H. Oaks, "The Keys and Authority of the Priesthood"
  (Apr 2014): "Whoever functions in an office or calling received from one who holds priesthood keys
  exercises priesthood authority in performing her or his assigned duties." He tied this to D&C 107:5
  ("appendages"). *For the Strength of Youth*, "Young Women and the Priesthood" (Aug 2021): young women set
  apart under keys exercise priesthood authority; they don't hold keys; they receive priesthood power by
  keeping covenants.

## 5. Review of Gemini's suggestions

| Suggestion | Status | Note |
|---|---|---|
| Add the youth questions missing from the game | ✅ Accept | Repentance (FSY #12) and "worthy to enter" (#13) |
| Separate youth path from adult path | ❌ Not needed | No separate youth set exists; the game already uses the youth list |
| "Worthiness = effort, not perfection" | ✏️ Reword | Use the Handbook's word "striving" |
| Parent may be present | ✅ Accept | Add a home-screen note |
| "Limited-use recommend" wording | ✏️ Avoid | Current Church pages mostly say "temple recommend" |
| Oaks / Nelson priesthood-authority teaching | ✅ Verified | See section 4 |
| "Appendage meant a body part in old English" | ❌ Inaccurate | It meant something added to a main thing. Linking D&C 107:5 to 1 Cor 12 is the parent's teaching comparison — present it as a comparison, not a definition |
| Keys / offices / authority "stat bars" | ✅ Usable idea | Keys: bishop (and quorum presidents for their quorums). Offices: ordained young men. Authority: anyone set apart under keys, boys and girls |
| Girls "fully unlock the oath and covenant" at the temple | ✏️ Reword | Church wording: women receive priesthood power by keeping covenants. D&C 84 describes the oath and covenant of the priesthood |
| Aaronic Priesthood ordination interview content | ⏸ Hold | Couldn't read Handbook ch. 10/18/31 sections; keep any priesthood level for boys *and* girls, per the official meeting |

## 6. Added Dec 5 (parent approved the full list, "all looks good")

The game now has 16 levels: A → B → C → Questions 1–13. Saved progress moved to a new key
(`bea-temple-path-v2`), so earlier progress on this device starts over.

| Level | Readings (📘 Church-cited · ✋ added, approved) | Key verse | Game |
|---|---|---|---|
| A. What is the temple? | ✋ D&C 109:8; ✋ Malachi 4:5–6 (4:6 stops before "lest I come and smite the earth with a curse"); ✋ 1 Cor 15:29 + D&C 124:29–30 | Malachi 4:6 (shortened) | Catch family names 👴 👵 📜 in the font on oxen 🐂⛲🐂 |
| B. One body, many members | ✋ D&C 107:5 + 1 Cor 12:12, 18–21, 27 (presented as a comparison); ✋ D&C 20:57–59 + 107:85 (deacons only) with a "From the General Handbook (not scripture)" box on Young Women age-group presidencies; ✋ D&C 84:33, 38–40, 44 (oath and covenant) | 1 Cor 12:27 | Sort cards: 🔑 keys / 🧰 priesthood office / 🏅 set apart to serve |
| C. All 13 questions | ✋ Isaiah 2:2; Isaiah 2:3. Page lists all 13 questions in simple words, plus: you can ask the bishop anything and bring a parent; it's about striving, not being perfect | Isaiah 2:3 (first part) | Climb the mountain of the LORD (lanes), dodge 🪨 |
| Q12. Repentance | 📘 D&C 58:42–43; 📘 Mosiah 26:30 with ✋ 26:29 for context | D&C 58:42 | Tap heavy stones 🪨 → doves 🕊️ |
| Q13. Worthy to enter | 📘 Moroni 10:32; ✋ D&C 97:16 (v.15 dropped) | Moroni 10:32 (first part) | Sort: ✅ true / ❌ not true (myths like "I have to be perfect first") |

Notes:
- Start-here levels have no "interview practice" box; Questions 1–13 do.
- New indigo verses: 1 Cor 12:19, 12:20, 12:27; D&C 58:42.
- Fixed: Q8's Gospel Library link for Numbers 15 was broken; a check now confirms every book has a link.
- Game shapes now repeat more (4 sort, 3 lanes) because there are 16 levels.

## 7. Open decisions for the parent

1. ~~Opening levels~~ — decided: A, B, C. ~~Q12/Q13~~ — added. ~~Level B~~ — deacons only, plus Handbook box
   for Young Women age-group presidencies. ~~Review style~~ — one list, approved Dec 5.
2. ~~Rename~~ — decided Dec 5: **The Covenant Path** (like Scripture Trail). The parent thinks of it as a
   catechesis along the covenant path, with the temple as the final destination. Keep one game with the
   current levels (no separate Baptism stop for now). Covenant-path element: the banner path starts at
   "Baptism ✓" with a 🕊️ dove (a dove, since bees don't get baptized; the Holy Ghost came like a dove at
   Jesus's baptism), 👣 footprints show progress, and Bea waits at the temple. Bea guides both the
   priesthood/Church-organization level and the temple levels (a hive works together like the Church; busy
   bees are like temple workers). If a Baptism stop is ever added, its guide is the dove.
3. ~~Commit to the repo~~ — done Dec 5 (`covenant-path/`, not linked from the Scripture Trail app).

## 8. Build & test notes

- One self-contained `index.html`. Verse text injected by `build.py` from the scripture JSON; parts are
  specs like `v:'D&C 59:9-10;D&C 59:16'`.
- Automated checks: every verse exists; every word-help word appears in its own part; every key verse is
  inside the reading; game hints match the emoji used; indigo verses ≤ 21 words.
- Playwright run plays all 16 levels in both modes (reading → wrong-chip rejection → verse → game →
  checkpoint → win) with no page errors.
- Progress is saved in the browser under `covenant-path-v3`, keyed by level id (one device only).
- **No question numbers shown to kids (parent decision Dec 5):** the path order (shared first) made numbers
  jump (4 → 6, then 5 and 7 later). Cards are labeled "Baptism stretch" or "Temple stretch," titles show no
  number, progress dots show ✓, and the all-questions list is unnumbered. Official numbering stays only in
  this tracker and the code (`id`).
- **Home Screen app (Dec 5):** its own `manifest.webmanifest` ("Covenant Path"), icons in `icons/`
  (temple at the top of the path, dove at the start, Bea), and `sw.js` scoped to the folder — separate from
  Scripture Trail. Live link after the PR is merged: the repo's site address + `/covenant-path/`.

## Dark mode (Dec 9, 2026)
- Same as the Scripture Trail weekly games: a "🌙 Dark mode" switch at the top right, off by default, hidden during play.
- Uses the same saved setting (`scripture-trail-dark`), so turning it on in either app turns it on in both (same site).
- Extra dark colors added for Covenant Path parts (day cards, temple banner, intro, steps, game cards and bins).
