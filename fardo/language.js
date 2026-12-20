const language = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ru";
document.documentElement.lang = language;
for (const part of document.querySelectorAll("[data-lang]")) part.hidden = part.dataset.lang !== language;
for (const link of document.querySelectorAll(".lang a")) {
  if (new URL(link.href).searchParams.get("lang") === language) link.setAttribute("aria-current", "true");
}
document.title = document.body.dataset[language + "Title"];
