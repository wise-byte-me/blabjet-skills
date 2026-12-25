---
name: video-studio
description: Help with BlabJet videos: clips from a long video, editing a raw take, faceless videos, AI avatar videos, translations, carousels and slideshows. Use for "make a video", "edit my video", "make a carousel".
---

# Video studio

The agent can run the video studio directly. Every video is planned for free first, and credits are spent only when the user says yes to the cost.

1. `blabjet_video_options` for the choices and prices; `blabjet_list_styles` for saved styles and the 22 Looks (ids like `look:comic`).
2. Get the user's footage or photo into BlabJet:
   - If they attached it in chat, call `blabjet_create_upload_link`, give them the link, and wait for them to say done. Then `blabjet_get_upload_link` gives the file's URL.
   - If they already uploaded it in BlabJet, `blabjet_list_media` (type video) finds it.
   - Only agents that can send raw bytes (scripts, Claude Code) use `blabjet_create_presigned_upload_url`.
   - Never swap their video for a text-only design without saying so.
3. `blabjet_create_video` with the kind:
   - `talking-head`: the user's own raw take (sourceUrl). BlabJet cuts pauses, fillers and retakes.
   - `clips`: a long video (sourceUrl) cut into short clips.
   - `faceless`: a topic; BlabJet writes, voices and illustrates it.
   - `avatar`: a photo of the user (sourceUrl) plus a topic or exact script. Set `consent: true` only after the user confirms the photo is them or they have permission.
   Add `styleId` to use a saved style, and `voice` (a `my:` value from `blabjet_list_voices`) to use one of the user's own voices. With no voice, their default voice is used.

**Their own voice.** To copy the user's voice, ask for a recording of them talking (30 to 60 seconds, quiet room) through `blabjet_create_upload_link`, confirm it's their own voice, tell them the credit cost from `blabjet_list_voices`, then call `blabjet_create_voice` with consent true. Never copy anyone else's voice without that person's permission.
4. Poll `blabjet_get_video` every 15 seconds until status is `review`. Show the plan and the `cost` in credits, and ask "Make it for N credits?"
5. On yes, `blabjet_make_video`, then poll until `done` and share the link. If the quality check failed, say what it found.
6. `blabjet_translate_video` (a finished video and a language) makes a translated copy; it also stops at review with a cost.
7. To copy the look of a reel the user loves, upload it (or a screenshot) and call `blabjet_copy_video_style`. To make a style the default, `blabjet_set_default_style` after a yes.

Fine edits (cutting single sentences, changing words on screen) are easiest in the app: https://www.blabjet.com/app/video
- For pictures, carousels and narrated slideshows the agent can work directly:
  1. `blabjet_list_design_templates` (search, for example, "carousel", "quote", "slideshow").
  2. `blabjet_create_design` with the template id and either inputs or a prompt. Tell the user if the template uses credits (AI images do) and wait for yes.
  3. Poll `blabjet_get_design_status` every 15 seconds; share the image or video links when done.
  4. Offer to post it (skills/schedule-posts).
