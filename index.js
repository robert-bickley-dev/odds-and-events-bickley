// components: input number form
// add number button
// number bank to display all inputed numbers
// sort 1 button
// sort all button
// even field/form
// odd field/form

// sort 1 state function
// sort all state function

// a way to clear the numbers from the input form after sorted
// === Constants ===

// === State ===
let inputNumbers = [];
let evenNumbers = [];
let oddNumbers = [];

function sortOne(number) {
  if (number % 2 === 0) {
    evenNumbers.push(number);
  } else {
    oddNumbers.push(number);
  }
  render();
}

function sortAll(numbers) {
  for (number of numbers) {
    if (number % 2 === 0) {
      evenNumbers.push(number);
    } else {
      oddNumbers.push(number);
    }
    render();
  }
}

// === Components ===

function InputForm() {
  const $form = document.createElement("form");
  $form.classList.add("input-form");
  $form.innerHTML = `
    <label> Add a number <input name="number" type="number" /></label> 
  
  `;

  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData($form);
  });
  return $form;
}

function SortOne() {
  const $button = document.createElement("button");
  $button.classList.add("sort-one");
  $button.innerHTML = `"Sort 1"`;
  $button.addEventListener("click", () => {
    sortOne(inputNumbers[0]);
  });
  return $button;
}

// === Render ===

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
      <h1>Number Sorter</h1>
      <input-form></input-form>
      <sort-one-button></sort-one-button>
      <sort-all-button></sort-all-button>
      <even-form></even-form>
      <odd-form></odd-form>
      `;

  const $inputForm = InputNumber();
  $app.querySelector("input-form").replaceWith($inputForm);
}

render();
