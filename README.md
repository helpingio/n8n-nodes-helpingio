# n8n-nodes-helpingio

An n8n community node for [helping.io](https://helping.io), a hosted Open Responses API. helping.io keeps each conversation for you, so a workflow sends only the new message, and it can remember what each of your users tells the model across conversations.

## Install

In n8n, open **Settings → Community Nodes → Install** and enter `n8n-nodes-helpingio`.

## Credentials

Create an API key at [app.helping.io](https://app.helping.io), then add a **helping.io API** credential in n8n and paste the key. Leave **Base URL** as `https://api.helping.io/v1`.

## Operations

**Response**
- **Create**: send a message to a model. Choose how it continues:
  - *New Conversation*
  - *Previous Response*: pass the `id` of the response it follows, for example `{{ $json.id }}` from the node before
  - *Conversation*: pass a conversation ID
  - **Memory ID** (optional): your own ID for the end user. Conversations that send the same ID share what the model has learned about that user.
  - The answer is in `output_text`; the full response object is passed through.
- **Get** and **Delete** a stored response.

**Conversation**: Create, Get, Get Items (the messages in order), Delete.

**Model**: Get Many.

Deleting a response or conversation stops it being readable at once; its content is erased 30 days later.

## Example: a chat that remembers each user

1. A trigger with the user's message and your user ID.
2. **helping.io → Response → Create** with *Continue From* = *Previous Response*, using the last response ID you stored for that user (or *New Conversation* the first time), and **Memory ID** = your user ID.
3. Store the returned `id` for the user's next message.

## Models

Any model ID from `https://api.helping.io/models`, such as `anthropic/claude-sonnet-5-5`, `openai/gpt-6-luna` or `google/gemini-3.5-flash-lite`.

## Links

- [helping.io docs](https://docs.helping.io)
- [n8n community nodes](https://docs.n8n.io/integrations/community-nodes/)

## License

MIT
