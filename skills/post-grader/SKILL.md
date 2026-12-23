---
name: post-grader
description: Score a social post out of 10 and list the top fixes. Use for "grade this post", "is this good?", or inside post-writer.
---

# Post grader

Score each part from 1 to 10, then a weighted total:

| Part | Weight | What a 9 looks like |
| --- | --- | --- |
| Hook | 40% | First line makes the reader need the next one |
| Curiosity | 15% | Opens a gap the post closes |
| Emotion | 15% | Surprise, relief, pride or a little anger |
| Shareable | 10% | Someone would send it to a friend or save it |
| Voice | 10% | Sounds like the brief, not like a brochure |
| Fit | 10% | Right length, format and call to action for the network |

Rules: a 7 is good, an 8 is strong, nothing gets a 10. Give the total with one decimal, the three biggest fixes in one line each, and quote the line each fix is about. Don't rewrite the post unless asked.

To use BlabJet's own grader (same scorecard as the app, free), call `blabjet_grade_post` with the text and network and report its score and fixes.
