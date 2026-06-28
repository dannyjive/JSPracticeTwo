function renderNotes(noteList) {
    list.innerHTML = "";

    noteList.forEach((note, index) => {
        const li = document.createElement("li");
        li.textContent = note;

        if (index === selectedIndex) {
            li.classList.add("selected");
        }

        li.addEventListener("click", () => {
           selectedIndex = index;
           renderNotes(notes);
        });

        list.appendChild(li);
    })

    selectedText.textContent = selectedIndex === null ? "None" : notes[selectedIndex];
}

addBtn.addEventListener("click", () => {
    const value = input.value.trim();

    if (!value) return;

    notes.push(value);

    renderNotes(notes);

    input.value = "";
})

search.addEventListener("input", () => {
    const filtered = notes.filter(note => note.toLowerCase().includes(search.value.toLowerCase())
);

renderNotes(filtered);

});

renderNotes(notes)