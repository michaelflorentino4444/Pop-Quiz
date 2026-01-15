alert`You have been selected for a random pop quiz`;
const username = prompt("Enter your name");
alert(`Hello, and Welcome, ${username}`);

const userInput = prompt(`Which came first the chicken or the egg?
    [1] Chicken
    [2] Egg`);

let selection = Number(userInput);

if (selection !== 1 && selection !== 2) {
  alert(`Invalid Entry. Refresh and Try Again!`);
}
if (selection === 1) {
  alert(`That's Correct!! Next Question`);
} else if (selection === 2) {
  alert(`Sorry That's Incorrect :( Next Question`);
}
if (selection === 1) {
  alert(`You're 1 of 3. Nice!`);
} else if (selection === 2) {
  alert(`You're 0 of 3 :(`);
}
const userInput2 = prompt(`Why is 6 afraid of 7?
  [1] 7 8 9
  [2]9 8 7`);

const selection2 = Number(userInput2);

if (selection2 !== 1 && selection2 !== 2) {
  alert(`Invalid Entry. Refresh and Try Agian`);
}
if (selection2 === 1) {
  alert(`That's Correct!! Next Question`);
} else if (selection2 === 2) {
  alert(`Sorry That's Incorrect :( Next Question`);
}
if (selection === 1 && selection2 === 1) {
  alert(`Wow You're 2 of 3. Keep Going!`);
} else if (selection === 2 && selection2 === 1) {
  alert(`You're 1 of 3 correct. You're Doing Good`);
} else if (selection === 1 && selection2 === 2) {
  alert(`You're still 1 of 3 correct. Cmon you got THIS!!`);
} else if (selection === 2 && selection2 === 2) {
  alert(`You're 0 of 3 but its not over YET!!!`);
}

const userInput3 = prompt(`What is the square root of pie?
  [1] flour
  [2] 3.14`);

const selection3 = Number(userInput3);

if (selection3 !== 1 && selection3 !== 2) {
  alert(`Invalid Entry Refresh and Try Again!`);
}
if (selection3 === 2) {
  alert(`That's Correct!!`);
} else if (selection3 === 1) {
  alert(`Sorry That's Incorrect :(`);
}
if (selection === 1 && selection2 === 1 && selection3 === 2) {
  alert(`Wow You're 3 of 3 Correct. Great Job!`);
} else if (selection === 2 && selection2 === 1 && selection3 === 2) {
  alert(`You're 2 of 3 correct. So Close!!!`);
} else if (selection === 1 && selection2 === 2 && selection3 === 2) {
  alert(`You're 2 of 3 correct. So Close!!!`);
} else if (selection === 2 && selection2 === 1 && selection3 === 1) {
  alert(`You're 1 of 3 correct. You did pretty Good`);
} else if (selection === 1 && selection2 === 2 && selection3 === 1) {
  alert(`You're 1 of 3 correct. You did pretty Good`);
} else if (selection === 2 && selection2 === 2 && selection3 === 2) {
  alert(`You're 1 of 3. You did pretty Good`);
} else if (selection === 2 && selection2 === 2 && selection3 === 1) {
  alert(`You're 0 of 3. Better Luck Next Time`);
}
