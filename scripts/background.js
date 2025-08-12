function openOrSwitchToTab(queryUrl, createUrl, callback) {
  chrome.tabs.query({ url: queryUrl }, (tabs) => {
    if (tabs.length > 0) {
      chrome.tabs.update(tabs[0].id, { active: true }, callback ? () => callback(tabs[0]) : null);
    } else {
      chrome.tabs.create({ url: createUrl }, callback);
    }
  });
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.task === "completed") {
    chrome.action.openPopup();
  } else if (request.action === "open-youtube") {
    openOrSwitchToTab("*://*.youtube.com/*", "https://www.youtube.com");
  } else if (request.action === "open-florafauna") {
    openOrSwitchToTab("*://*.florafauna.ai/*", "https://www.florafauna.ai");
  } else if (request.action === "start-flora-signup") {
    openOrSwitchToTab("*://*.florafauna.ai/*", "https://www.florafauna.ai", (tab) => {
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["scripts/flora_signup.js"]
      });
    });
  } else if (request.action === "open-temp-mail") {
    openOrSwitchToTab("https://tempmail.edu.kg/en/", "https://tempmail.edu.kg/en/");
  } else if (request.action === "copy-temp-mail") {
    openOrSwitchToTab("https://tempmail.edu.kg/en/", "https://tempmail.edu.kg/en/", (tab) => {
      // Inject the script after the tab is ready
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["scripts/tempmail.js"]
      });
    });
  } else if (request.action === "open-x") {
    openOrSwitchToTab("*://*.x.com/*", "https://x.com");
  }
});