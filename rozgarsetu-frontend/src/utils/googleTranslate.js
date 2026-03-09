export function changeGoogleLanguage(lang) {
  const select = document.querySelector(".goog-te-combo");

  if (!select) return;

  select.value = lang;
  select.dispatchEvent(new Event("change"));
}