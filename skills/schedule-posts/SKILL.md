---
name: schedule-posts
description: Publish, schedule or queue posts on the user's connected accounts, and check, move or cancel scheduled ones. Use for "schedule this", "post this now", "what's scheduled?".
---

# Schedule posts

1. Call `blabjet_list_accounts`. Match the networks the user wants to account ids. Facebook and LinkedIn pages need `pageId`; Pinterest needs a board from `blabjet_list_pinterest_boards`.
2. For media, use public URLs. For a file the user attached in chat, use `blabjet_create_upload_link` (give them the link, then `blabjet_get_upload_link`). For something they already uploaded to BlabJet, use `blabjet_list_media`.
3. Show each post: account, text (first line), media, and when: now, a time (ISO 8601 in the user's time zone), or the next free weekly slot. Wait for yes.
4. Call `blabjet_create_post` once per account (`scheduledTime`, or `useNextFreeSlot: true`, or neither for now). For posts sent now, poll `blabjet_get_post_status` until published or failed.
5. Other requests: list with `blabjet_list_schedules`, change with `blabjet_update_schedule`, cancel with `blabjet_delete_schedule` (confirm first, it can't be undone), see results with `blabjet_list_posts`.

LinkedIn and X posts made "by hand" wait in the user's BlabJet Dashboard under **Ready to post** at their time.
