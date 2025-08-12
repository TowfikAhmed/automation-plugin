# AI Site Maker Chrome Extension Guide

This document provides essential knowledge for AI agents working with this Chrome extension codebase.

## Architecture Overview

This is a Chrome extension that automates interactions with various web services:

- Main functionality is automated account creation on FloraFauna.ai using temporary email addresses
- Uses a popup-based UI for user interactions
- Background service worker handles tab management and script injection

### Key Components

1. **Popup Interface** (`popup/`)

   - Entry point: `popup.html` with corresponding `popup.js`
   - Groups actions by service (YouTube, Flora, Temp Mail, X)
   - Uses simple CSS for styling (`popup.css`)

2. **Background Service** (`scripts/background.js`)

   - Handles tab management via `openOrSwitchToTab` function
   - Injects content scripts for automation
   - Manages message passing between popup and content scripts

3. **Automation Scripts** (`scripts/`)
   - `flora_signup.js`: Automates FloraFauna.ai signup process using XPath selectors
   - `tempmail.js`: Handles temporary email generation and copying

## Key Patterns and Conventions

### XPath-based Element Selection

```javascript
// Example from flora_signup.js
function getElementByXPath(xpath) {
	return document.evaluate(
		xpath,
		document,
		null,
		XPathResult.FIRST_ORDERED_NODE_TYPE,
		null
	).singleNodeValue;
}
```

### Message Passing Pattern

- Components communicate using Chrome's message passing:

```javascript
// Send message from content scripts
chrome.runtime.sendMessage({ task: "completed" });

// Listen in background.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
	if (request.task === "completed") {
		chrome.action.openPopup();
	}
});
```

### Tab Management

- Uses centralized tab management in background.js:

```javascript
function openOrSwitchToTab(queryUrl, createUrl, callback)
```

## Development Workflows

### Adding New Site Automation

1. Create a new content script in `scripts/`
2. Add new host permissions in `manifest.json`
3. Add UI elements to `popup.html` and handlers in `popup.js`
4. Register message handlers in `background.js`

### Testing

- Manual testing required for site interactions
- XPath selectors may need updates if target sites change their structure
- Test on both new tabs and existing tabs

## Integration Points

1. **Host Permissions** (manifest.json)

   - Currently supports: florafauna.ai, tempmail.edu.kg
   - Add new hosts here before attempting site automation

2. **Clipboard API**

   - Used for transferring email addresses between temp mail and signup forms
   - Requires `clipboardRead` and `clipboardWrite` permissions

3. **Chrome APIs**
   - tabs
   - scripting
   - runtime messaging

## Common Gotchas

1. **XPath Reliability**

   - Site updates may break XPath selectors
   - Current selectors are documented in `readme.md`
   - Use `waitForElement` helper to handle dynamic content

2. **Tab Management**

   - Always use `openOrSwitchToTab` instead of direct tab creation
   - Helps prevent duplicate tabs and improve UX

3. **Clipboard Operations**
   - Always handle clipboard operations asynchronously
   - Check permissions in manifest.json when adding new clipboard features
