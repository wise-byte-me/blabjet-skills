---
name: plan-my-week
description: Plan seven days of posts across the user's networks from one source or topic, then schedule them after a yes. Use for "plan my week", "make a week of content".
---

# Plan my week

1. Get one source (a link, a file, or a topic). Read it with `blabjet_create_source` (use `web-research` for a bare topic).
2. Call `blabjet_list_accounts`. Pick one post a day per main network; ask if unsure.
3. Write the week with `blabjet_week_pack` (the source id, or the pasted text; free), or with `blabjet_repurpose` (variations up to 3) for a single network. Then pick and polish the best per day using skills/post-grader. Mix formats: a story, a list, a contrarian take, proof, a question, a behind-the-scenes, an offer.
4. Show a table: day · network · first line · score. Ask "Schedule all of these?"
Before asking, `blabjet_plan_times` shows the exact time each account's next free slot falls on, so the table can show real times. If the user has no slots, offer to add some with `blabjet_add_slot` (see them with `blabjet_list_slots`).
5. On yes, create each with `blabjet_create_post` and `useNextFreeSlot: true` (or the times they gave). Report what was scheduled with `blabjet_list_schedules`.

For a week planned and scheduled on one screen inside the app, send them to BlabJet → Repurpose → **Week pack** (https://www.blabjet.com/app/studio).
