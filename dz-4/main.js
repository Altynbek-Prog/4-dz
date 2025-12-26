function checkNumber() {
  let num = prompt("Введите число:");
  num = Number(num);
  if (isNaN(num)) {
    alert("Сказали же число!");
    return;
  }
  if (num % 2 === 0) {
    alert("У тебя четное");
  } else {
    alert("У тебя нечетное");
  }
}
checkNumber();
