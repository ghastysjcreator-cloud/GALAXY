// Galaxy
// Доработай страницу проекта Galaxy так, чтобы она стала более интересной. Здесь тоже нужно добавить больше интерактивных элементов и в этот раз светлую тему.
// Это задание — творческое, так что всё в твоих руках. Единственное условие — используй anime.js.
document.addEventListener("DOMContentLoaded", () => {
  let canvas = document.getElementById("starfield");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  let context = canvas.getContext("2d");
  context.fillStyle = "rgb(0, 0, 0)";
  context.beginPath();
  context.fill();
  for (let i = 0; i < 101; i++) {
    context.beginPath();
    context.arc(Math.floor(Math.random() * canvas.width), Math.floor(Math.random() * canvas.height), 1, 0, Math.PI * 2);
    context.fillStyle = "rgb(200, 200, 200)";
    context.fill();
  }

  let LIGHT_BG = "rgb(200, 200, 200)";
  let DARK_BG = "rgb(0, 0, 0)";
  let item_names = ["Тарелка", "Кружка", "Ракета", "Марсоход"];
  let button = document.querySelector(".arrow-next");
  let item_name_objects = document.querySelectorAll(".merch-item-name");
  let team1 = document.querySelector(".team1");
  let team2 = document.querySelector(".team2");
  let team3 = document.querySelector(".team3");
  let height = Math.max(
    parseInt(getComputedStyle(team1).getPropertyValue("height")),
    parseInt(getComputedStyle(team2).getPropertyValue("height")),
    parseInt(getComputedStyle(team3).getPropertyValue("height")),
  );
  team1.style.height = `${height}px`;
  team2.style.height = `${height}px`;
  team3.style.height = `${height}px`;

  function scrollDown() {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  }

  button.addEventListener("click", scrollDown);

  for (let i = 0; i < item_names.length; i += 1) {
    item_name_objects[i].textContent = item_names[i];
  }

  function change_theme() {
    let header = document.querySelector("header");
    if (current_backgroundColor === LIGHT_BG) {
      anime({
        targets: header,
        backgroundColor: DARK_BG, // The new background color (Hex, RGB, HSL)
        easing: "easeInOutQuad", // Optional: smoothing the transition
        duration: 1000,
      }); //animejs
      current_backgroundColor = DARK_BG;
    } else {
      anime({
        targets: header,
        backgroundColor: LIGHT_BG, // The new background color (Hex, RGB, HSL)
        easing: "easeInOutQuad", // Optional: smoothing the transition
        duration: 1000,
      });
      current_backgroundColor = LIGHT_BG;
    }

    document.body.classList.toggle("dark");
    // header.style.backgroundColor = current_backgroundColor;
    // header.style.backgroundSize = "cover";
  }

  let change_theme_button = document.querySelector(".switch-theme-button");
  let current_backgroundColor = LIGHT_BG;
  change_theme_button.addEventListener("click", change_theme);

  // Подсчет стоимости билета
  function calc_price() {
    let days_input = document.querySelector(".days-input");
    let days_amount = days_input.value;
    if (days_amount == "") {
      days_input.style.border = "1px solid #AD4851";
    } else {
      let one_day_price = +document.querySelector(".submit-select").value;
      let total = +days_amount * one_day_price;
      days_input.style.border = "none";
      days_input.style.borderBottom = "1px solid #5D4229";
      alert(total);
    }
  }
  let calc_button = document.querySelector(".submit-btn-calc");
  calc_button.addEventListener("click", calc_price);

  // Красивая кнопка 'Отправить'
  function make_transparent() {
    send_btn.style.backgroundColor = "transparent";
  }

  function make_colorful() {
    send_btn.style.backgroundColor = "#C2AB99";
  }

  let send_btn = document.querySelector(".submit-btn-send");

  send_btn.addEventListener("mouseenter", make_transparent);
  send_btn.addEventListener("mouseleave", make_colorful);

  // Пасхалка
  function easter_egg() {
    let mars1 = document.querySelector(".mars1");
    let mars2 = document.querySelector(".mars2");
    let mars3 = document.querySelector(".mars3");
    let mars4 = document.querySelector(".mars4");
    let mars5 = document.querySelector(".mars5");
    mars1.style.color = "#AD4851";
    mars2.style.color = "#AD4851";
    mars3.style.color = "#AD4851";
    mars4.style.color = "#AD4851";
    mars5.style.color = "#AD4851";
  }

  let mars = document.querySelector(".mars1");
  mars.addEventListener("click", easter_egg);

  let item_descriptions = [
    "Тарелка с принтом Марса. Доступна в красном и белом цветах",
    "Кружка с принтом Марса. Доступа в красном и белом цветах",
    "Масштабная модель одной из ракет Galaxy",
    "Масштабная модель масохода (мы покупаем их у NASA)",
  ];
  let item_prices = [1000, 1000, 2500, 5000];
  let item_description_objects = document.querySelectorAll(".merch-item-descr");
  let item_price_objects = document.querySelectorAll(".merch-item-price");
  for (let i = 0; i < item_description_objects.length; i += 1) {
    item_description_objects[i].textContent = item_descriptions[i];
    item_price_objects[i].textContent = item_prices[i];
  }
  let cart_items = document.querySelector(".cart-items");

  let modal = document.getElementById("cart-modal");

  let close_button = document.querySelector(".close-cart");

  let total_modal_price = document.querySelector(".cart-total-value");

  close_button.addEventListener("click", close_modal);

  // взять cart-items и отрисовать их в модальном окне
  // нужно использовать for потом взять внутри него cart и использовать ключик i для доступа к каждому элементу массива cart
  // дальше нужно создать внутри цикла элемент, который будет представлять товар в модальном окне, и положить туда всю информацию о товаре, которая есть в обьекте cart[i],
  // а потом уже этот элемент нужно будет положить внутрь cart-items
  //создай див и положи внутрь него имя
  // и этот див положи в cart-items
  function open_modal() {
    console.log("open");
    modal.classList.toggle("hidden");
    cart_items.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {
      const cartItem = document.createElement("div");
      cartItem.classList.add("cart-item");
      cartItem.innerHTML = `
        <div class="items">
        <div class="item-img"><img width="250" height="250" src="${cart[i].img}" alt="${cart[i].name}"></div>
        <div class="item-name">${cart[i].name}</div>
        <div class="item-price">${cart[i].price}</div>
        <div class="item-descr">${cart[i].descr}</div>
        <div class="item-qty">Qty: ${cart[i].qty}</div>
        </div>
        `;
      cart_items.appendChild(cartItem);
    }
  }

  function close_modal() {
    console.log("close");
    modal.classList.toggle("hidden");
  }

  const cart = [];

  let cart_items_count = document.querySelector(".cart-amount");
  let add_to_cart_buttons = document.querySelectorAll(".add-to-cart-btn");
  for (let i = 0; i < add_to_cart_buttons.length; i += 1) {
    add_to_cart_buttons[i].addEventListener("click", function () {
      if (cart.find((item) => item.name === item_names[i]) === undefined) {
        let item = {
          id: cart.length + 1,
          name: item_names[i],
          price: item_prices[i],
          descr: item_descriptions[i],
          img: "",
          qty: 1,
        };
        if (i === 0) {
          item.img = "IMAGE/plateIMG.png";
        }
        if (i === 1) {
          item.img = "IMAGE/cupIMG.png";
        }
        if (i === 2) {
          item.img = "IMAGE/rocketIMG.png";
        }
        if (i === 3) {
          item.img = "IMAGE/roverIMG.png";
        }

        cart.push(item);
      } else {
        cart.find((item) => item.name === item_names[i]).qty += 1;
      }

      cart_items_count.innerHTML = cart.length - 1;
    });
  }
  let total_price = 0;
  let cart_button = document.querySelectorAll(".nav-item")[4];
  cart_button.addEventListener("click", open_modal);
  let cart_button_text = cart_button.querySelector(".cart-text");
  for (let i = 0; i < add_to_cart_buttons.length; i += 1) {
    add_to_cart_buttons[i].addEventListener("click", function () {
      cart_items_count.textContent = +cart_items_count.innerHTML + 1;
      total_modal_price.textContent = +total_modal_price.innerHTML + item_prices[i];
      total_price += item_prices[i];
      if (cart_button_text.textContent != "Корзина") {
        cart_button_text.textContent = total_price;
      }
    });
  }
  cart_button.addEventListener("click", function () {
    if (cart_button_text.innerHTML == "Корзина") {
      cart_button_text.innerHTML = total_price;
    } else {
      cart_button_text.innerHTML = "Корзина";
    }
  });
});
