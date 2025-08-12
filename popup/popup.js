document.addEventListener('DOMContentLoaded', function() {
  const openYoutubeButton = document.getElementById('open-youtube');
  openYoutubeButton.addEventListener('click', function() {
    chrome.runtime.sendMessage({ action: 'open-youtube' });
  });

  const openFlorafaunaButton = document.getElementById('open-florafauna');
  openFlorafaunaButton.addEventListener('click', function() {
    chrome.runtime.sendMessage({ action: 'open-florafauna' });
  });

  const startFloraSignupButton = document.getElementById('start-flora-signup');
  startFloraSignupButton.addEventListener('click', function() {
    chrome.runtime.sendMessage({ action: 'start-flora-signup' });
    window.close(); // Close the popup
  });

  const openTempMailButton = document.getElementById('open-temp-mail');
  openTempMailButton.addEventListener('click', function() {
    chrome.runtime.sendMessage({ action: 'open-temp-mail' });
  });

  const copyTempMailButton = document.getElementById('copy-temp-mail');
  copyTempMailButton.addEventListener('click', function() {
    chrome.runtime.sendMessage({ action: 'copy-temp-mail' });
    window.close(); // Close the popup
  });

  const openXButton = document.getElementById('open-x');
  openXButton.addEventListener('click', function() {
    chrome.runtime.sendMessage({ action: 'open-x' });
  });
});