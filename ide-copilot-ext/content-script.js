// content-script.js
const oldError = console.error;
const oldWarn = console.warn;
let buffer = {errors:[], warns:[]};

console.error = function(...a){
  buffer.errors.push(a.join(' '));
  oldError.apply(console, a);
};
console.warn = function(...a){
  buffer.warns.push(a.join(' '));
  oldWarn.apply(console, a);
};

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'getErrors') {
    sendResponse({errors: buffer.errors, warns: buffer.warns});
    buffer = {errors:[], warns:[]};
  }
});