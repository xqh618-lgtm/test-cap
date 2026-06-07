const countElement = document.querySelector("#count");
const button = document.querySelector("#addButton");
const message = document.querySelector("#message");

let count = 0;

button.addEventListener("click", () => {
  count += 1;
  countElement.textContent = count;
  message.textContent = `你已经练习了 ${count} 次，可以提交一次新变化。`;
});
