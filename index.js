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
const bank = [];
const evens = [];
const odds = [];

function addToBank(number) {
  bank.push(number);
  render();
}

function sort() {
  const number = bank.shift();
  if (number % 2 === 0) {
    evens.push(number);
  } else {
    odds.push(number);
  }
}

function sortOne() {
  sort();
  render();
}

function sortAll() {
  while (bank.length) {
    sort();
  }
  render();
}

// === Components ===

function NumberForm() {
  const $form = document.createElement("form");
  $form.classList.add("number-form");
  $form.innerHTML = `
    <label> Enter number:
    <input name="number" type="number" />
    </label>
    <button type="submit" data-action="add"> Add number</button> 
    <button type="submit" data-action="sortOne"> Sort 1</button>
    <button type="submit" data-action="sortAll"> Sort All</button>
  `;

  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const action = event.submitter.dataset.action;
    if (action === "add") {
      const data = new FormData($form);
      const number = data.get("number");

      if (number === null || number === "") return;

      addToBank(+number);
    } else if (action === "sortOne") {
      sortOne();
    } else if (action === "sortAll") {
      sortAll();
    }
  });
  return $form;
}

function NumberInBank(number) {
  const $span = document.createElement("span");
  $span.textContent = number;
  return $span;
}

function NumberBank(label, numbers) {
  const $bank = document.createElement("section");
  $bank.classList.add("bank");
  $bank.innerHTML = `
    <h2>${label}</h2>
    <output></output>
  `;

  const $numbers = numbers.map(NumberInBank);
  $bank.querySelector("output").replaceChildren(...$numbers);

  return $bank;
}

// === Render ===

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
      <h1>Odds and Events</h1>
      <NumberForm></NumberForm>
      <NumberBank id="bank"></NumberBank>
      <NumberBank id="evens"></NumberBank>
      <NumberBank id="odds"></NumberBank>
      `;

  $app.querySelector("NumberForm").replaceWith(NumberForm());
  $app.querySelector("NumberBank#bank").replaceWith(NumberBank("Bank", bank));
  $app
    .querySelector("NumberBank#evens")
    .replaceWith(NumberBank("Evens", evens));
  $app.querySelector("NumberBank#odds").replaceWith(NumberBank("Odds", odds));
}

render();
