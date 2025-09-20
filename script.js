// 🚀 Assignment: Mastering JavaScript Fundamentals

// -----------------
// Part 1: Basics
// -----------------
const checkAgeBtn = document.getElementById("checkAgeBtn");
const ageInput = document.getElementById("ageInput");
const ageResult = document.getElementById("ageResult");

checkAgeBtn.addEventListener("click", () => {
  let age = Number(ageInput.value);

  if (isNaN(age) || age <= 0) {
    ageResult.textContent = "❌ Please enter a valid age.";
  } else if (age >= 18) {
    ageResult.textContent = "✅ You are eligible to vote!";
  } else {
    ageResult.textContent = "⚠️ Sorry, you are too young to vote.";
  }
});

// -----------------
// Part 2: Functions
// -----------------
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const sumBtn = document.getElementById("sumBtn");
const sumResult = document.getElementById("sumResult");

// Function 1: Add two numbers
function calculateSum(a, b) {
  return a + b;
}

// Function 2: Format a message
function formatMessage(result) {
  return `The result is: ${result}`;
}

sumBtn.addEventListener("click", () => {
  let n1 = Number(num1.value);
  let n2 = Number(num2.value);
  let sum = calculateSum(n1, n2);
  sumResult.textContent = formatMessage(sum);
});

// -----------------
// Part 3: Loops
// -----------------
const countdownBtn = document.getElementById("countdownBtn");
const countdownList = document.getElementById("countdownList");

countdownBtn.addEventListener("click", () => {
  countdownList.innerHTML = ""; // Clear previous countdown

  // Example 1: For loop countdown
  for (let i = 5; i >= 1; i--) {
    let li = document.createElement("li");
    li.textContent = i;
    countdownList.appendChild(li);
  }

  // Example 2: While loop (adding "Blast off!")
  let j = 0;
  while (j < 1) {
    let li = document.createElement("li");
    li.textContent = "🚀 Blast Off!";
    countdownList.appendChild(li);
    j++;
  }
});

// -----------------
// Part 4: DOM Manipulation
// -----------------
const toggleBtn = document.getElementById("toggleBtn");
const toggleMessage = document.getElementById("toggleMessage");

toggleBtn.addEventListener("click", () => {
  toggleMessage.classList.toggle("hidden"); // Toggle visibility
  toggleBtn.textContent = toggleMessage.classList.contains("hidden")
    ? "Show Message"
    : "Hide Message";
});
