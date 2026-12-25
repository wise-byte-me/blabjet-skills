# BlabJet Skills

Plug your AI agent into [BlabJet](https://www.blabjet.com). Your agent writes, plans, designs and schedules your social posts through your own BlabJet account, and BlabJet does the posting.

Nothing to install on your computer. BlabJet runs in your browser; these skills just teach your agent how to use it.

## Before you start

1. Sign in to BlabJet and open **API & MCP**.
2. Press **Create key** and copy the key. It's shown once.
3. Keep the key out of chats. Put it where your agent's settings ask for it.

A key belongs to one brand. If you run several brands, make a key in each and connect each one.

The BlabJet MCP server is at `https://www.blabjet.com/mcp`. It takes your key in the `blabjet-api-key` header (or `Authorization: Bearer <key>`).

## Install

| Agent | How |
| --- | --- |
| Claude Code | `/plugin marketplace add wise-byte-me/blabjet-skills`, then `/plugin install blabjet-skills@blabjet-skills`. Set `BLABJET_API_KEY` in your shell first. |
| Claude desktop, claude.ai or the Claude phone app | Settings → Connectors → Add custom connector → URL `https://www.blabjet.com/mcp` → Add → **Connect**, sign in to BlabJet, pick a brand, press Allow. No key needed. Then upload the `skills/` folders as skills. |
| ChatGPT | Settings → Connectors → Add an MCP server with the same URL and header. |
| Cursor | Copy `.mcp.json` into your project's `.cursor/mcp.json` and set `BLABJET_API_KEY`. |
| Gemini CLI | Add the server to `~/.gemini/settings.json` (`"httpUrl": "https://www.blabjet.com/mcp"`, header `blabjet-api-key`). `GEMINI.md` here gives it its instructions. |

Then say **"set up BlabJet"**. Your agent checks the connection and lists your accounts.

## Say this

| Say | What happens |
| --- | --- |
| `set up BlabJet` | Connects and lists your social accounts |
| `write my brand brief` | Asks a few questions and writes a one-page brief your posts follow |
| `write a LinkedIn post about <topic>` | Writes it in your voice, grades it, fixes the weak parts |
| `grade this post: <text>` | Scores the hook, curiosity, emotion and fit, with the top fixes |
| `give me 10 hooks about <topic>` | Opening lines from proven patterns |
| `turn this into posts: <link>` | Reads a video, article or PDF and writes a post for each network |
| `plan my week` | Seven days of posts from one source, then schedules them when you say yes |
| `schedule these` | Puts drafts on your calendar, or in your next free weekly slots |
| `make a faceless video about <topic>` | Plans it free, shows the credit cost, makes it when you say yes |
| `make an avatar video from my photo` | Your photo talks your script, with captions and your style |
| `translate my last video into Spanish` | A translated copy, re-voiced and lip-synced |
| `copy the style of this reel` | Saves the look of a reel you love as your video style |
| `make a quote card that says <text>` | Makes the visual from a BlabJet template |
| `set up comment-to-DM for <keyword>` | Builds the automation and turns it on when you say yes |
| `how did my posts do this week?` | Reads your top posts and tells you what to do next |

Your agent always shows you posts, accounts and times, and waits for your yes, before anything is published or credits are spent.

## Why BlabJet

Other kits install gigabytes of tools on your computer and need an AI coding agent to run them. BlabJet is a web app: videos, carousels, scheduling, comment-to-DM and analytics already work in your browser. These skills are an extra way in, not a requirement.

## Licence

MIT. See [LICENSE](LICENSE).
