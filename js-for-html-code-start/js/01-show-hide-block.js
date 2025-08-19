const button = document.querySelector("#button");
const content = document.querySelector("#content");

button.addEventListener("click", function () {
  console.log("Click!!!");

  if (content.classList.toggle("content-hidden")) {
    button.textContent = "Открыть блок";
  } else {
    button.textContent = "Закрыть блок";
  } //Короткий вариант toggle прописываем в условие!

  //   console.log("Click!!!");

  //   content.classList.toggle("content-hidden");

  //   if (content.classList.contains("content-hidden")) {
  //     button.textContent = "Открыть блок";
  //   } else {
  //     button.textContent = "Закрыть блок";
  //   } //Более длинная версия
});
