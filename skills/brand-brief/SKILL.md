---
name: brand-brief
description: Write or update the user's one-page brand brief (what they sell, who buys, the action they want, voice, proof, words to avoid). Use for "write my brand brief", "set my voice", or before writing posts when no brief exists.
---

# Brand brief

The brief steers every post, video and show feed. BlabJet keeps it on its **Brand brief** page (https://www.blabjet.com/app/brand).

0. Read the current brief with `blabjet_get_brand_brief`. Only ask about fields that are empty or that the user wants to change.

1. Ask, in one short message, for what is missing:
   - What you sell, in a sentence
   - Who buys it
   - The one action you want readers to take (book, buy, comment a keyword, visit a link)
   - Real stories, results or numbers you can use
   - How you sound, and words or claims to avoid
   - Your @handle and main link
2. Write the brief in under 250 words, in these headings: Offer · Buyer · Action · Proof · Voice · Avoid · Links.
3. Use only what the user said. Mark gaps as [ADD].
4. Show it and ask "Save this to BlabJet?" On yes, save it with `blabjet_save_brand_brief` (fields: audience, action, offer, stories, voice, wedge for a strong opinion, avoid, links). Only send fields the user gave you.
