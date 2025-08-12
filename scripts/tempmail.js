function getElementById(id) {
  return document.getElementById(id);
}

async function copyTempMail() {
  try {
    const deleteButton = getElementById("deleteEmail");
    if (deleteButton) {
      deleteButton.click();
    } else {
      console.error("Delete button not found.");
    }

    await new Promise(resolve => setTimeout(resolve, 1000)); // Wait for 1 second

    const emailInput = getElementById("emailInput");
    if (emailInput) {
      const email = emailInput.value;
      await navigator.clipboard.writeText(email);
      console.log("Copied to clipboard:", email);
    } else {
      console.error("Email input not found.");
    }
  } catch (error) {
    console.error("Error during temp mail copy:", error);
  } finally {
    // Send a message to the background script when the task is done
    chrome.runtime.sendMessage({ task: "completed" });
  }
}

copyTempMail();