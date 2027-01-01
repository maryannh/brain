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
  toggle.append(type, heading.textContent);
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
("use strict");
const search = document.querySelector("#search"),
  category = document.querySelector("#category"),
  kind = document.querySelector("#kind"),
  result = document.querySelector("#results");
const sections = [...document.querySelectorAll(".category")];
function filter() {
  const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const section of sections) {
    let visible = 0;
    for (const entry of section.querySelectorAll(".entry")) {
      const match =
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
  if (!count) result.textContent += " — try a different search or filter.";
}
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
  filter();
  search.focus();
};
