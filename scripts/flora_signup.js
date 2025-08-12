function getElementByXPath(xpath) {
  return document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
}

function waitForElement(xpath, timeout = 10000) { // Default timeout of 10 seconds
  return new Promise((resolve, reject) => {
    const interval = 100; // Check every 100ms
    const endTime = Date.now() + timeout;

    const check = () => {
      const element = getElementByXPath(xpath);
      if (element) {
        resolve(element);
      } else if (Date.now() > endTime) {
        reject(new Error(`Element with XPath "${xpath}" not found within ${timeout}ms.`));
      } else {
        setTimeout(check, interval);
      }
    };
    check();
  });
}

async function floraSignup() {
  await new Promise(resolve => setTimeout(resolve, 1000));
  try {
    const signUpButton = await waitForElement("/html/body/main/header/div/div/div/div[4]/div[1]/button");
    signUpButton.click();
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    const emailInput = await waitForElement("//*[@data-id='auth-email-input']");
    const text = await navigator.clipboard.readText();
    emailInput.value = text;

    // Dispatch an 'input' event to trigger the application's state update
    const inputEvent = new Event('input', { bubbles: true });
    emailInput.dispatchEvent(inputEvent);

    const nextButton = await waitForElement("//*[@data-id='auth-submit-button']");
    nextButton.click();

    const fnameInput = await waitForElement("//*[@data-id='auth-firstname-input']");
    fnameInput.value = "John";
    const inputEvent1 = new Event('input', { bubbles: true });
    fnameInput.dispatchEvent(inputEvent1);

    const lnameInput = await waitForElement("//*[@data-id='auth-lastname-input']");
    lnameInput.value = "Doe";
    const inputEvent2 = new Event('input', { bubbles: true });
    lnameInput.dispatchEvent(inputEvent2);

    const p1Input = await waitForElement("//*[@data-id='auth-password-input']");
    p1Input.value = text;
    const inputEvent3 = new Event('input', { bubbles: true });
    p1Input.dispatchEvent(inputEvent3);

    const p2Input = await waitForElement("//*[@data-id='auth-confirm-password-input']");
    p2Input.value = text;
    const inputEvent4 = new Event('input', { bubbles: true });
    p2Input.dispatchEvent(inputEvent4);

    const finalButton = await waitForElement("//*[@data-id='auth-submit-button']");
    finalButton.click();
    console.log("Sign-up form filled. Final button clicked.");

  } catch (error) {
    console.error("Error during Flora sign-up:", error);
  } finally {
    // Send a message to the background script when the task is done
    chrome.runtime.sendMessage({ task: "completed" });
  }
}

floraSignup();