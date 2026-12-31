"use strict";
const finder = document.querySelector("[data-finder]");
if (finder) {
  const box = finder.querySelector("input");
  const results = document.querySelector("[data-results]");
  const status = finder.querySelector("[role=status]");
  const all = Array.from(results.querySelectorAll("details"));
  const clear = finder.querySelector("button");
  const ja = document.documentElement.lang === "ja";
  function normalize(value) {
    return value.normalize("NFKC").toLowerCase().trim();
  }
  function filter() {
    const text = normalize(box.value);
    const terms = text.split(/\s+/);
    let count = 0;
    all.forEach(item => {
      const words = normalize(item.textContent);
      item.hidden = !terms.every(term => words.includes(term));
      if (!item.hidden) count += 1;
    });
    clear.hidden = !text;
    if (!text) status.textContent = "";
    else if (!count) status.textContent = ja ? "該当する項目が見つかりません。別の言葉をお試しください。" : "No matching questions. Try another word.";
    else status.textContent = ja ? count + "件見つかりました" : count + (count === 1 ? " result" : " results");
  }
  function reset() { box.value = ""; filter(); box.focus(); }
  function reveal() {
    const item = document.getElementById(location.hash.slice(1));
    if (item && item.tagName === "DETAILS") {
      if (item.hidden) { box.value = ""; filter(); }
      item.open = true;
      item.scrollIntoView({block: "start"});
    }
  }
  box.addEventListener("input",filter);
  clear.addEventListener("click",reset);
  finder.hidden = false;
  window.addEventListener("hashchange",reveal);
  window.addEventListener("pageshow", () => { filter(); reveal(); });
}
