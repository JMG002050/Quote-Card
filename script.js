/*
INPUT: 
what data do i have?
3 different yard sizes, which will have
a different price

user must select one for quote

OUTPUT:
what do i need to return/show/change?
we need to return the cost depending on 
the yard size

PROCESS:
what steps get me from input to output?
listen for option being selected
return value

EDGE CASES:
what could go wrong?
the user simply clicks on the button but
hasn't selected an option, we can alert
the user an option must be selected
*/ 



// right code
// Select HTML elements
const yardSize = document.querySelector("#size");
const isOvergrown = document.querySelector("#overgrown");
const quoteBtn = document.querySelector(".quote-btn");
const quote = document.querySelector(".quote");

// Listen for button click
quoteBtn.addEventListener("click", () => {

  let cost = 0;
  // Edge case: nothing selected
  if (yardSize.value === "") {
    alert("Please select a yard size.");
    return; // i am done, stop running the function
  }

  // Determine quote
  if (yardSize.value === "small") {
    cost += 50;
  } else if (yardSize.value === "medium") {
    cost += 65;
  } else if (yardSize.value === "large") {
    cost += 85;
  }

  // Is the lawn overgrown?
  if (isOvergrown.value === "yes") {
    cost += 20;
  } 
  // Display final quote (only once)    
  quote.textContent = `Your quote is $${cost}`;
  // Show the result
  quote.classList.add("show-quote");
});