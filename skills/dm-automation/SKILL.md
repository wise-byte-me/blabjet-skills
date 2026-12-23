---
name: dm-automation
description: Set up and manage comment-to-DM and DM keyword automations on Instagram and Facebook, and read or answer DMs and comments. Use for "comment MAGIC and DM them", "check my DMs", "reply to comments".
---

# DM automation

New automation:
1. Get the keyword(s), the post (or every post), the DM text, an optional link button, and an optional public reply under the comment. Suggest 3 to 6 public reply versions so they rotate.
2. Show the full automation and ask before turning it on.
3. Call `blabjet_create_automation`. Then show it with `blabjet_list_automations`.

Manage: pause or edit with `blabjet_update_automation` or `blabjet_update_automation_trigger`; archive with `blabjet_delete_automation` (confirm first); results with `blabjet_get_automation_analytics`, `blabjet_list_automation_runs` and `blabjet_list_automation_logs`.

Inbox: read with `blabjet_list_conversations`, `blabjet_list_messages` and `blabjet_list_comments`. Draft replies, show them, and only send after a yes, with `blabjet_send_message` or `blabjet_post_comment`.
