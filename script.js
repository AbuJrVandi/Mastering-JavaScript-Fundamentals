// ===== Part 1: Variables and Conditionals =====

// Selecting DOM elements for age checking
const ageInput = document.getElementById('ageInput');
const checkAgeBtn = document.getElementById('checkAgeBtn');
const ageResult = document.getElementById('ageResult');

checkAgeBtn.addEventListener('click', () => {
  // Get user input and convert to number
  const age = Number(ageInput.value);

  // Check if input is a valid number
  if (isNaN(age) || age <= 0) {
    ageResult.textContent = 'Please enter a valid age.';
    return;
  }

  // Conditional logic based on age
  if (age >= 18) {
    ageResult.textContent = 'You are an adult.';
  } else {
    ageResult.textContent = 'You are a minor.';
  }
});


// ===== Part 2: Functions =====

// Function 1: Greet user
function greetUser(name) {
  return `Hello, ${name}! Welcome to JavaScript learning.`;
}

// DOM elements for greeting
const greetBtn = document.getElementById('greetBtn');
const greetResult = document.getElementById('greetResult');

greetBtn.addEventListener('click', () => {
  // For demo, prompt user for name
  const userName = prompt('What is your name?');
  if (userName) {
    greetResult.textContent = greetUser(userName);
  } else {
    greetResult.textContent = 'No name entered.';
  }
});


// Function 2: Calculate sum of an array of numbers
function calculateSum(numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

// DOM elements for sum calculation
const numbersInput = document.getElementById('numbersInput');
const sumBtn = document.getElementById('sumBtn');
const sumResult = document.getElementById('sumResult');

sumBtn.addEventListener('click', () => {
  // Get input string, split by commas, convert to numbers
  const numsStr = numbersInput.value.split(',');
  const nums = numsStr.map(str => Number(str.trim())).filter(n => !isNaN(n));

  if (nums.length === 0) {
    sumResult.textContent = 'Please enter valid numbers separated by commas.';
    return;
  }

  const sum = calculateSum(nums);
  sumResult.textContent = `Sum of numbers: ${sum}`;
});


// ===== Part 3: Loops =====

// Loop 1: Countdown from 10 to 1
const countdownBtn = document.getElementById('countdownBtn');
const countdownDisplay = document.getElementById('countdownDisplay');

countdownBtn.addEventListener('click', () => {
  let output = 'Countdown: ';
  for (let i = 10; i > 0; i--) {
    output += i + ' ';
  }
  countdownDisplay.textContent = output.trim();
});

// Loop 2: List colors in an array
const colors = ['Red', 'Green', 'Blue', 'Yellow', 'Purple'];
const listColorsBtn = document.getElementById('listColorsBtn');
const colorList = document.getElementById('colorList');

listColorsBtn.addEventListener('click', () => {
  // Clear previous list items
  colorList.innerHTML = '';

  // Use forEach loop to add colors as list items
  colors.forEach(color => {
    const li = document.createElement('li');
    li.textContent = color;
    colorList.appendChild(li);
  });
});


// ===== Part 4: DOM Manipulation =====

// DOM elements for theme toggling and adding paragraphs
const toggleThemeBtn = document.getElementById('toggleThemeBtn');
const addParagraphBtn = document.getElementById('addParagraphBtn');
const dynamicContent = document.getElementById('dynamicContent');

// Toggle dark mode class on body element
toggleThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Add new paragraph dynamically
addParagraphBtn.addEventListener('click', () => {
  const newPara = document.createElement('p');
  newPara.textContent = 'This is a dynamically added paragraph.';
  dynamicContent.appendChild(newPara);
});
