// Power Gym · [Your name] · [Enrollment number]
// Experiment 9 uses browser dialogs to read three numbers and show the result.
function runCalculator() {
  const amountText = prompt("Loan amount in so'm?");
  if (amountText === null) return;
  const rateText = prompt("Annual interest rate (%)?");
  if (rateText === null) return;
  const monthsText = prompt("How many months?");
  if (monthsText === null) return;

  const amount = Number(amountText);
  const rate = Number(rateText);
  const months = Number(monthsText);
  if (amount > 0 && rateText.trim() !== "" && rate >= 0 && rate <= 100
      && months >= 1 && months <= 60 && months % 1 === 0) {
    const payment = Math.round(instalment(amount, rate, months));
    const total = payment * months;
    const message = `Monthly payment: ${payment} so'm. Total: ${total} so'm.`;
    alert(message);
    console.log(message);
  } else {
    alert("Enter a positive amount, a rate from 0 to 100 and 1 to 60 whole months.");
  }
}

runCalculator();
