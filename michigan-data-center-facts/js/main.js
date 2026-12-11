(function () {
  const items = Array.from(document.querySelectorAll("details.qa"));
  const groups = Array.from(document.querySelectorAll(".faq-group"));
  const chips = Array.from(document.querySelectorAll("[data-filter]"));
  const search = document.querySelector("#q");
  const count = document.querySelector("#result-count");
  const empty = document.querySelector("#empty");
  let filter = "all";
  let locking = false;

  function norm(value) {
    return value.toLowerCase().replace(/\s+/g, " ").trim();
  }

  items.forEach((el) => {
    el.dataset.search = norm(el.textContent);
    el.addEventListener("toggle", () => {
      if (!locking && el.open) {
        history.replaceState(null, "", "#" + el.id);
      }
    });
  });

  function apply() {
    const query = norm(search.value);
    let visible = 0;
    locking = true;
    items.forEach((el) => {
      const categoryOk = filter === "all" || el.dataset.category === filter;
      const textOk = !query || el.dataset.search.includes(query);
      const show = categoryOk && textOk;
      el.hidden = !show;
      if (show) {
        visible += 1;
        if (query) el.open = true;
      }
    });
    groups.forEach((group) => {
      const any = Array.from(group.querySelectorAll("details.qa")).some((el) => !el.hidden);
      group.hidden = !any;
    });
    locking = false;
    const total = items.length;
    count.textContent =
      query || filter !== "all"
        ? "Showing " + visible + " of " + total + " questions"
        : total + " questions";
    empty.hidden = visible !== 0;
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filter = chip.dataset.filter;
      chips.forEach((item) => {
        item.setAttribute("aria-pressed", item === chip ? "true" : "false");
      });
      chip.scrollIntoView({ inline: "nearest", block: "nearest" });
      apply();
    });
  });

  search.addEventListener("input", apply);

  document.querySelector("#clear").addEventListener("click", () => {
    search.value = "";
    filter = "all";
    chips.forEach((chip) => {
      chip.setAttribute("aria-pressed", chip.dataset.filter === "all" ? "true" : "false");
    });
    locking = true;
    items.forEach((el) => {
      el.open = false;
    });
    locking = false;
    apply();
    search.focus();
  });

  document.querySelector("#expand-all").addEventListener("click", () => {
    locking = true;
    items.forEach((el) => {
      if (!el.hidden) el.open = true;
    });
    locking = false;
  });

  document.querySelector("#collapse-all").addEventListener("click", () => {
    locking = true;
    items.forEach((el) => {
      el.open = false;
    });
    locking = false;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    event.preventDefault();
    search.focus();
  });

  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.matches("details.qa")) target.open = true;
  }

  apply();
})();
