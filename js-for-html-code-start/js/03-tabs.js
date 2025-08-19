//нашли все заголовки табов по дата атрибуту
const tabHeaders = document.querySelectorAll("[data-tab]");

//нашли все content box
const contentBoxes = document.querySelectorAll("[data-tab-content]");

tabHeaders.forEach(function (item) {
  item.addEventListener("click", function () {
    // скрыть все content boxes
    contentBoxes.forEach(function (item) {
      item.classList.add("hidden");

      //выбрать нужный content box и показать его
      const contentBox = document.querySelector("#" + this.dataset.tab); //ошибка не находит tab!!!
      contentBox.classList.remove("hidden");
    });
  });
});
