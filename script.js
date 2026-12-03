const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

const themeButton = document.querySelector(".theme-btn");

// Получаем сохранённую тему
const savedTheme = localStorage.getItem("theme");

// Проверяем сохранённую тему
if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeButton.textContent = "🌙";
} else {
    document.body.classList.remove("light-mode");
    themeButton.textContent = "☀️";
}

themeButton.addEventListener("click", function () {
    if (document.body.classList.contains("light-mode")) {
        document.body.classList.remove("light-mode");
        themeButton.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.add("light-mode");
        themeButton.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
});
// Находим форму
const contactForm = document.querySelector(".contact-form");
// Находим поле имени
const nameInput = document.querySelector("#name");
// Находим поле email
const emailInput = document.querySelector("#email");
// Находим поле сообщение 
const messageInput = document.querySelector("#message");

// Находим  элемент для сообщениий
const formMessage = document.querySelector("#form-message");

// Обратываем отправку формы
contactForm.addEventListener("submit", function(event) {

    // Предотвращаем перезагрузку  страницы
    event.preventDefault();

    //Получаем введенные в данные
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Проверяем заполнение  ли все поля
    if (name === "" || email === "" || message === ""){
        // Показываем сообщение об ошибке 
        formMessage.textContent = "Please fill in all fields!";
        formMessage.style.color = "red";
    } else if (!email.includes("@") || !email.includes(".")) {
        formMessage.textContent = "Invalid email!";
        formMessage.style.color = "red";
    } else {
        // Показываем сообщение об успехе
        formMessage.textContent = "Thanks," + name + "! Sending Will be availbale soon.";
        formMessage.style.color = "green";
        //Очищаем форму
        contactForm.reset();
    }
    
});
const visitorNameInput = document.querySelector("#visitor-name");
const saveNameButton = document.querySelector("#save-name");
const welcomeMessage = document.querySelector("#welcome-message");
// проверяем, есть ли сохранённое имя
const savedName = localStorage.getItem("visitorName");
if (savedName) {
    welcomeMessage.textContent = "welcome back," + savedName + "!";
}

saveNameButton.addEventListener("click", function() {
const name = visitorNameInput.value.trim();
    if (name === "") {
        welcomeMessage.textContent = "Please enter your name!";
    } else {
        localStorage.setItem("visitorName", name);
        welcomeMessage.textContent = "Welcome, " + name + "!";
    }
    
    

});
const projectCards = document.querySelectorAll(".project-card");

function arrangeCards(centerIndex) {
    projectCards.forEach(function(card, index) {
        card.classList.remove (
            "position-left",
            "position-center",
            "position-right",
        );
        if (index === centerIndex) {
            card.classList.add("position-center");
        } else if (index === (centerIndex + 1) % projectCards.length) {
            card.classList.add("position-right");
        } else {
            card.classList.add("position-left");
        }
    });
}
projectCards.forEach(function(card, index) {
    card.addEventListener("click", function() {
        arrangeCards(index);
    });
});
arrangeCards(0);


