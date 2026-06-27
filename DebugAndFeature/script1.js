// This code is supposed to display a list of products and let the user remove them.

// ⭐ Add this feature

// Add an input box and an Add Product button.

// Requirements:

// Ignore empty input.
// Trim whitespace.
// Add the new product to the end of the array.
// Clear the input after adding.
// Re-render the list.
// Update the product count.

const products = [
  "Keyboard",
  "Mouse",
  "Monitor"
];

const list = document.getElementById("productList");
const count = document.getElementById("count");
const input = document.getElementById('inputBox')
const addBtn = document.getElementById('addButton')

addBtn.addEventListener('click', () => {
    // read input
    const text = input.value.trim();
    
    //validate
    if (text.length === 0){
      alert('Please enter product.')
      input.value = "";
      return
    }

    const isDuplicate = products.some((prod) => prod.toLowerCase() === text.toLowerCase());

    if (isDuplicate) {
      alert('Product already exists.');
      input.value = "";
      return;
    };
    
    //update array
    products.push(text);

    //re-render
    renderProducts();

    //clear input
    input.value = "";
})



function renderProducts() {
  list.innerHTML = "";

  if (products.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No products available.";
    list.appendChild(li);
  } else {

  products.forEach((product, index) => {
    const li = document.createElement("li");
    li.textContent = product;

    const button = document.createElement("button");
    button.textContent = "Remove";

    button.addEventListener("click", () => {
      products.splice(index, 1);
      renderProducts();
    });

    li.appendChild(button);
    list.appendChild(li);
  });
  }

  count.textContent = products.length;
}

renderProducts();