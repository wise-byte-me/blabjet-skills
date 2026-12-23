---
name: video-studio
description: Help with BlabJet videos: clips from a long video, editing a raw take, faceless videos, AI avatar videos, translations, carousels and slideshows. Use for "make a video", "edit my video", "make a carousel".
---

# Video studio

BlabJet's video tools run in the app, where the user reviews and approves each video before credits are spent:
https://www.blabjet.com/app/video

- **Clips from a long video**, **Edit my video**, **Faceless video**, **AI avatar video** and **Translate this video** are all there. Point the user to the right one and offer to write the script or topic for them first (skills/post-writer, skills/viral-hooks).
- For pictures, carousels and narrated slideshows the agent can work directly:
  1. `blabjet_list_design_templates` (search, for example, "carousel", "quote", "slideshow").
  2. `blabjet_create_design` with the template id and either inputs or a prompt. Tell the user if the template uses credits (AI images do) and wait for yes.
  3. Poll `blabjet_get_design_status` every 15 seconds; share the image or video links when done.
  4. Offer to post it (skills/schedule-posts).
