---
name: repurpose
description: Turn one video, article, X post, TikTok, PDF, audio file, text or research question into native posts for each network. Use for "turn this into posts", "repurpose this link".
---

# Repurpose

1. Call `blabjet_create_source` with the right `sourceType` (youtube, article, x, tiktok, pdf, audio, text or web-research) and the URL or text. If it comes back still processing, poll `blabjet_get_source_status` every 15 seconds.
2. Ask which networks, unless the user said. Call `blabjet_repurpose` with the source id and those networks. It's free and only makes drafts.
3. Grade each draft quickly (skills/post-grader) and fix any under 7.
4. Show the drafts grouped by network. Offer to schedule them (skills/schedule-posts) or plan a full week (skills/plan-my-week).
