# Ticketdesk AI chat widget

[![version](https://img.shields.io/npm/v/ticketdesk-chatbot.svg)](https://www.npmjs.com/package/ticketdesk-chatbot)
[![license](https://img.shields.io/npm/l/ticketdesk-chatbot.svg)](https://github.com/ticketdesk-ai/ticketdesk-chatbot/blob/main/LICENSE)
[![hits per month](https://data.jsdelivr.com/v1/package/npm/ticketdesk-chatbot/badge)](https://www.jsdelivr.com/package/npm/ticketdesk-chatbot)

The open source chat widget for [Ticketdesk AI](https://ticketdesk.ai). Add it to any website to answer visitors with an AI chatbot and hand the conversation to your team when a person needs to step in.

![Ticketdesk AI chat widget](https://raw.githubusercontent.com/ticketdesk-ai/ticketdesk-chatbot/main/assets/ticketdesk-ai-chatbot.png)

The widget renders inside a shadow root, so your site's CSS doesn't change it and its styles don't leak into your page. Colors, position, the welcome message, suggestion buttons and the contact details it asks for are all set from your Ticketdesk AI dashboard. You don't need to change the embed code to update them.

## Add the widget to your site

1. Log in to [Ticketdesk AI](https://app.ticketdesk.ai/settings/chatbots) and open Settings > Chatbots.
2. Create a chatbot and add your website's domain to its allowed domains. The widget stays hidden on any other domain.
3. Copy the embed code from the chatbot card and paste it before `</body>`:

```html
<script>
  window.TICKETDESK_ID = 'd-xxxxxx_s-xxxxxxxx'; // your Ticketdesk ID
</script>
<script src="https://ticketdesk.ai/ticketdesk-chatbot.min.js" defer></script>
```

The same file is on npm CDNs if you prefer to pin a version:

```html
<script src="https://cdn.jsdelivr.net/npm/ticketdesk-chatbot@0.4.1/dist/ticketdesk-chatbot.min.js" defer></script>
```

If the widget doesn't appear, open the browser console. The widget logs the reason with a `[Ticketdesk AI]` prefix, for example when the page's domain isn't allowed or the ID is malformed.

## Start and stop the widget from code

Leave out `window.TICKETDESK_ID` and the script only defines `window.ticketdesk`. Call `initChatbot` when you want the widget, for example after cookie consent or only on some pages:

```js
const chat = window.ticketdesk.initChatbot('d-xxxxxx_s-xxxxxxxx');

// Later: unmount the widget and remove it from the page
chat.close();
```

Only one widget runs at a time. Calling `initChatbot` again with the same ID returns the running widget, and with a different ID it replaces it. Loading the script twice on a page is safe: the second copy does nothing.

### Show the chat inside a page

Pass a `container` to render the chat open inside an element, without the floating button. Give the element a height:

```js
window.ticketdesk.initChatbot('d-xxxxxx_s-xxxxxxxx', {
  container: document.getElementById('chat'),
});
```

`sessionId` and `clientId` open a specific conversation. Ticketdesk AI's chat page uses them for the "continue the chat" link in chat emails.

## Use it from npm

```bash
npm install ticketdesk-chatbot
```

```js
import { initChatbot } from 'ticketdesk-chatbot';

const chat = initChatbot('d-xxxxxx_s-xxxxxxxx');
```

The package bundles its own React, so it works in any framework or none. Importing it during server-side rendering does nothing; call `initChatbot` in the browser, such as in a React `useEffect` that returns `() => chat.close()`.

You can also place the widget with a custom element after the script has loaded:

```html
<ticketdesk-chatbot ticketdesk-id="d-xxxxxx_s-xxxxxxxx"></ticketdesk-chatbot>
```

## Develop

```bash
npm install
npm run dev          # demo page at http://localhost:5180/?id=d-xxxxxx_s-xxxxxxxx
npm run build        # type-check, then build dist/ticketdesk-chatbot.min.js (UMD) and .js (ES module)
npm run lint
```

`npm run dev` connects to a local Ticketdesk API on `http://localhost:8787`. Builds connect to `https://api.ticketdesk.ai`. Both are set in `src/lib/config.ts`. To try a build in a page, serve this folder with any static server and open `widget.html?id=d-xxxxxx_s-xxxxxxxx`; that page's domain must be allowed in the chatbot settings.

Issues and pull requests are welcome.

## Changelog

### 0.4.1

- The widget keeps its size on sites that change the page's root font size. Shopify's Dawn-based themes set it to 62.5%, which made the text, buttons and spacing about a third smaller. Sizes inside the widget no longer depend on the site's CSS.

### 0.4.0

Needs the Ticketdesk AI API from December 2026 or later for ratings and the quiet contact form.

- Contact details the chatbot asks for (name, email, phone) are rows at the top of the reply box, sent with the first message. Email and phone are checked inline. The form that appeared after the first message is gone.
- Replies show who wrote them: AI replies have an AI label, team replies the agent's name and photo or initials. Messages from the same sender are grouped, with day separators.
- Copy, thumbs up and thumbs down on AI and team replies.
- A bell in the header mutes the new reply sound. The choice is saved in the browser.
- End chat asks for confirmation, then closes the conversation. The reply box is replaced by "This chat has ended" and a Start a new chat button.
- While the widget is closed, a preview of the latest reply shows above the launcher.
- AI replies render Markdown: lists, bold, code and links.
- Text color follows the brand color, so light colors stay readable.
- The reply box grows with the text. Enter sends, Shift+Enter adds a line.
- The visitor's typing is shown to your team.
- A New messages button appears when the visitor has scrolled up.
- Full screen on phones.

### 0.3.0

- `initChatbot(id, { container })` renders the chat inline in an element, open, with no launcher, close or maximize buttons.
- `sessionId` and `clientId` options open a given conversation.
- Messages that arrived by email show "by email".

### 0.2.0

- The widget opens in the corner chosen in the chatbot settings (bottom right, bottom left, top right or top left). It always used bottom right before.
- After a dropped connection the widget joins the chat again automatically. Before, replies from your team stopped arriving until the visitor reopened the chat.
- The launcher shows an unread count for replies that arrive while the chat is closed.
- The contact form asks only for details the visitor hasn't given yet, and it isn't shown again once they're filled in.
- Links in messages are clickable and line breaks are kept.
- Voice messages are recorded in a format the browser supports (MP4 on Safari) and labeled with their real type. The mic button is hidden where recording isn't available.
- Errors can be dismissed, messages that couldn't be sent show a Retry button, and the menu and emoji picker close on Escape or an outside click.
- The launcher and chat window sit above the host page's own overlays, and the header has a close button.
- Buttons have accessible labels, and times use the visitor's locale.
- `initChatbot` no longer starts a second widget, works when the script loads in `<head>`, and exposes `window.ticketdesk.version`.
- The npm package has an ES module entry with TypeScript types and an MIT LICENSE file.

### 0.1.6

- Added suggestion buttons.

![Chat suggestions](https://raw.githubusercontent.com/ticketdesk-ai/ticketdesk-chatbot/main/assets/chat-suggestions.png)

## Support

- [Help center](https://ticketdesk.ai/docs)
- Email: support@ticketdesk.ai
- Or open a ticket from your Ticketdesk AI dashboard
