// Strip characters that could break out of text/attribute contexts (XSS guard)
// and cap length. Used for any user-typed text echoed back into the page.
export function cleanText(value, maxLength = 80) {
  return String(value ?? '').replace(/[<>"']/g, '').slice(0, maxLength);
}
