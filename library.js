const saved = new Set();
const storageKey = "brain:starred:v1";
const warning = document.querySelector("#storage-warning");
const starredView = () => location.hash === "#starred";
try {
  const items = JSON.parse(localStorage.getItem(storageKey) || "[]");
  for (const item of items) saved.add(item);
} catch {
  warning.hidden = false;
}

for (const [i, entry] of document.querySelectorAll(".entry").entries()) {
  const row = entry.querySelector(".entry-top"),
    heading = entry.querySelector("h3"),
    copy = row.querySelector(".copy");
  const panel = document.createElement("div"),
    toggle = document.createElement("button");
  panel.id = "record-" + i;
  panel.className = "panel";
  panel.hidden = true;
  toggle.className = "toggle";
  toggle.setAttribute("aria-controls", panel.id);
  toggle.setAttribute("aria-expanded", "false");
  const type = row.querySelector(".type");
  type.textContent = entry.dataset.kind;
  if (copy) {
    copy.setAttribute("aria-label", "Copy " + heading.textContent);
    copy.textContent = "Copy";
  }
  const key = heading.textContent.trim();
  const star = document
    .querySelector("#star-template")
    .content.firstElementChild.cloneNode(true);
  star.setAttribute("aria-label", "Star " + key);
  function updateStar() {
    star.setAttribute("aria-pressed", String(saved.has(key)));
    star.title = saved.has(key) ? "Remove star" : "Add star";
  }
  updateStar();
  row.insertBefore(star, copy);
  star.onclick = () => {
    const visibleStars = starredView()
      ? [...document.querySelectorAll(".entry:not([hidden]) .star")]
      : [];
    const index = visibleStars.indexOf(star);
    if (saved.has(key)) saved.delete(key);
    else saved.add(key);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...saved]));
    } catch {
      warning.hidden = false;
    }
    updateStar();
    filter();
    if (entry.hidden)
      (
        visibleStars[index + 1] ||
        visibleStars[index - 1] ||
        document.querySelector('.views a[href="#starred"]')
      ).focus();
  };
  const title = document.createElement("span");
  title.textContent = heading.textContent;
  const author = authorFromCredit(entry.querySelector(".credit")?.textContent);
  if (author) {
    const byline = document.createElement("span");
    byline.className = "byline";
    byline.textContent = author;
    title.append(byline);
  }
  toggle.append(type, title);
  heading.replaceChildren(toggle);
  row.className = "row";
  row.prepend(heading);
  while (row.nextSibling) panel.append(row.nextSibling);
  entry.append(panel);
  function expand(open) {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (open) panel.querySelector("details").open = true;
  }
  toggle.onclick = () => expand(panel.hidden);
  entry.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) {
      expand(false);
      toggle.focus();
    }
  });
}

const search = document.querySelector("#search"),
  category = document.querySelector("#category"),
  kind = document.querySelector("#kind"),
  result = document.querySelector("#results");
const sections = [...document.querySelectorAll(".category")];
function filter() {
  const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const onlyStars = starredView();
  const total = document.querySelectorAll('.star[aria-pressed="true"]').length;
  document.querySelector("#saved-count").textContent = total;
  for (const link of document.querySelectorAll(".views a"))
    link.setAttribute(
      "aria-current",
      link.hash === (onlyStars ? "#starred" : "#all") ? "page" : "false",
    );
  let count = 0;
  for (const section of sections) {
    let visible = 0;
    for (const entry of section.querySelectorAll(".entry")) {
      const match =
        (!onlyStars || entry.querySelector('.star[aria-pressed="true"]')) &&
        (!category.value || section.dataset.category === category.value) &&
        (!kind.value || entry.dataset.kind === kind.value) &&
        terms.every((t) => entry.textContent.toLowerCase().includes(t));
      entry.hidden = !match;
      if (match) {
        visible++;
        count++;
      }
    }
    section.hidden = visible === 0;
    section.querySelector("h2").innerHTML =
      section.dataset.category + "<small>" + visible + "</small>";
    document.querySelector("#reset").hidden = !(
      terms.length ||
      category.value ||
      kind.value
    );
  }
  result.textContent =
    "Showing " + count + (count === 1 ? " entry" : " entries");
  if (onlyStars && !total)
    result.textContent =
      "No stars yet. Choose All resources and tap a star to save an entry.";
  else if (!count) result.textContent += " — try a different search or filter.";
}
window.addEventListener("hashchange", filter);
search.addEventListener("input", filter);
category.addEventListener("change", filter);
kind.addEventListener("change", filter);
document.addEventListener("click", async (event) => {
  const button = event.target.closest("button.copy, button.copy-install");
  if (!button) return;
  const prompt = button.classList.contains("copy-install")
    ? button.closest(".install-command").querySelector(".install-code")
    : button.closest(".entry").querySelector(".template");
  if (!prompt) return;
  const originalLabel =
    button.dataset.copyLabel || (button.dataset.copyLabel = button.textContent);
  try {
    if (!navigator.clipboard) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(prompt.textContent);
    button.textContent = "Copied";
  } catch {
    const panel = prompt.closest(".panel");
    if (panel.hidden) panel.closest(".entry").querySelector(".toggle").click();
    const details = prompt.closest("details");
    if (details) details.open = true;
    const selection = window.getSelection(),
      range = document.createRange();
    range.selectNodeContents(prompt);
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = "Text selected";
  }
  setTimeout(() => {
    button.textContent = originalLabel;
  }, 1800);
});
filter();

document.querySelector("#reset").onclick = () => {
  search.value = category.value = kind.value = "";
  for (const field of [category, kind])
    field.dispatchEvent(new Event("change"));
  search.focus();
};

// Keep source notes, curators and licensing details in the expanded credit.
function authorFromCredit(credit) {
  if (
    !credit ||
    /^(Supplied |Source:|Inspired by |Reddit ·)|original author unknown|· original publisher|· official directory/.test(
      credit,
    )
  )
    return "";
  if (credit.includes("illustrated explanation"))
    return "Concept by @poteto · Illustrated by @Voxyz_ai";
  if (credit.includes("original illustrated concept"))
    return "Concept by @alex_prompter";
  if (credit.includes("Taste Skill contributors"))
    return "Leonxlnx & Taste Skill contributors";
  return credit.split(" · ")[0].trim();
}
