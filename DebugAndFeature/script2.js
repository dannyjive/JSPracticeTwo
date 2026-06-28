// Debug Challenge #4 — Notes App
// Expected Behavior
// Users can add notes.
// Clicking a note selects it.
// The selected note is highlighted.
// The selected note count is displayed.
// Search filters notes.
// Search is case-insensitive.

// There are 3 real bugs.

// Then you'll add 1 feature.

// // Your Feature

// Add a Delete Selected button.

// Requirements:

// If no note is selected, do nothing.
// Delete the selected note from the array.
// Clear the selection.
// Re-render the list.
// If a search is active, the filtered list should stay active after deletion.

// That last requirement is intentionally there because it's something people often miss.

const notes = [
  "Buy groceries",
  "Call Mom",
  "Finish project",
  "Book dentist"
];

let selectedIndex = null;

const input = document.querySelector("#noteInput");
const addBtn = document.querySelector("#addBtn");
const search = document.querySelector("#search");
const list = document.querySelector("#noteList");
const selectedText = document.querySelector("#selected");
const delBtn = document.querySelector('#deleteButton')

function renderNotes(noteList) {
  list.innerHTML = "";
  
  delBtn.textContent = 'Delete Selected';

  noteList.forEach((note, index) => {
    const li = document.createElement("li");
    li.textContent = note;


    const originalIndex = notes.indexOf(note);

    if (originalIndex === selectedIndex) {
      li.classList.add("selected");
    }


    li.addEventListener("click", () => {
      selectedIndex = originalIndex;
      updateList()
    });


    list.appendChild(li);
  });

  selectedText.textContent =
    selectedIndex === null
      ? "None"
      : notes[selectedIndex];
}

addBtn.addEventListener("click", () => {
  const value = input.value.trim();

  if (!value) return;

  notes.push(value);

  updateList();

  input.value = "";
});

delBtn.addEventListener("click", () => {
    if (selectedIndex === null) {
      return;
    } else {
    notes.splice(selectedIndex, 1);
    selectedIndex = null;
    updateList();
    }
});

search.addEventListener("input", updateList);

function updateList(){
  const query = search.value.toLowerCase();

  const filtered = notes.filter(note => note.toLowerCase().includes(query));

  renderNotes(filtered);
};

renderNotes(notes);