# The Covenant Path

A read-learn-play game for getting ready for baptism and the temple recommend interview.
It lives in this repo **alongside** the Scripture Trail, but it is **not linked from the Scripture Trail
app** (not in the hub's `WEEKS`, not in `sw.js`). Share it by its own link: this folder's `index.html`.

- 🐣 **Little Kids = the baptism path** (🕊️ dove guide): 8 shared questions; baptism is taught as a
  covenant, never as a washing or cleansing.
- 🦅 **Big Kids = the whole path** (🐝 Bea guide): the same 8 questions as review, then the temple stretch
  (What is the temple?, Priesthood: one body, all 13 questions, then Questions 5, 7, 11, 12, 13).

Every reading, why it was chosen, and every parent decision is in [`TRACKER.md`](TRACKER.md).
Read it before changing anything: added readings need the parent's approval.

## Rebuilding
Edit `tools/template.html`, then from this folder run:

```bash
python3 tools/build.py
```

It downloads the public-domain scripture files once and writes the exact verse text into `index.html`.
Never type verse text by hand.

Also published as a private claude.ai artifact: https://claude.ai/artifact/YGAxz1LZES27Bu56KwBMoM
