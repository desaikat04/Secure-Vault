const SearchModule = (() => {

  // Normalize text for consistent comparison
  function normalize(text) {
    return (text || "")
      .toLowerCase()
      .trim();
  }

  // 🔍 Core filter logic
  function filterNotes(notes, query) {
    const q = normalize(query);

    // if empty → return all notes
    if (!q) return notes;

    return notes.filter(note =>
      normalize(note.title).includes(q)
    );
  }

  // 🔗 Attach live search listener
  function attachSearch(inputElement, onSearch) {
    if (!inputElement) return;

    inputElement.addEventListener("input", () => {
      const query = inputElement.value;
      onSearch(query);
    });
  }

  // 🧼 Optional: clear search
  function clearSearch(inputElement, onSearch) {
    if (!inputElement) return;

    inputElement.value = "";
    onSearch("");
  }

  // ✨ Optional: highlight matches (for later upgrade)
  function highlight(text, query) {
    if (!query) return text;

    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escaped})`, "gi");

    return text.replace(regex, "<mark>$1</mark>");
  }

  return {
    filterNotes,
    attachSearch,
    clearSearch,
    highlight
  };

})();