---
name: setup
description: Connect the agent to the user's BlabJet account and check it works. Use for "set up BlabJet", "connect BlabJet", or when any BlabJet tool fails to connect.
---

# Set up BlabJet

1. Call `blabjet_get_user`. If it works, say which plan the workspace is on and go to step 3.
2. If it fails with a missing or wrong key:
   - In Claude (web, desktop or phone): Settings → Connectors → Add custom connector → `https://www.blabjet.com/mcp` → Connect, then sign in to BlabJet and press Allow. No key needed.
   - In other agents: open BlabJet → **API & MCP**, press **Create key**, and add it as the `blabjet-api-key` header for `https://www.blabjet.com/mcp` (see the Install table in README.md).
   - Never ask them to paste the key into the chat. If they do, tell them to revoke it in API & MCP and make a new one.
3. Call `blabjet_list_accounts` and list the connected accounts by network and name.
4. If none are connected, send them to BlabJet → **Accounts** (https://www.blabjet.com/app/accounts) to connect them.
5. Call `blabjet_get_credits` and say how many AI credits they have.
6. End with one next step: "Say *write my brand brief* to set your voice, or *plan my week* to start posting."
