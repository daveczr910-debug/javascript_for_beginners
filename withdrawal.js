const balance = 500;
const withdrawal = 200;

if (withdrawal > 0) {
  if (withdrawal <= balance) {
    console.log("Withdrawal successful");
  } else {
    console.log("Insufficient funds");
  }
} else {
  console.log("Invalid amount");
}