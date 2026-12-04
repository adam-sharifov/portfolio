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
        formMessage.textContent = "Thanks, " + name + "! Sending Will be available soon.";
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
    welcomeMessage.textContent = "Welcome back, " + savedName + "!";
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
// Данные проектов
const projects = [
    {
    title: "Portfolio Website",
    description:"Personal website built with HTML,CSS and JavaScript.",
    status:"done"
},
{
    title: "Landing Page",
    description:"A modern landing page with responsive design.",
    status:"soon"
},
{
    title:"Weather App",
    description:"A simple weather application with useful features.",
    status:"soon"

}
];
// Находим контайнер для карточек
const projectStack = document.querySelector(".project-stack");
// Создаем карточку для каждого проекта
projects.forEach(function(project, index) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const number = document.createElement("span");
    number.classList.add("project-number");
    number.textContent = "0" + (index + 1);

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const button = document.createElement("button");
    button.classList.add("project-open-btn");
    button.type = "button";

    if (project.status === "soon") {
        button.textContent = "Coming soon";
        button.disabled = true;
    } else {
        button.textContent = "Open project";
    }

    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(button);

    projectStack.appendChild(card);
});
// Теперь карточки уже есть на странице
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

// появление блоков при прокрутке
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);      
        }
    });
}, {threshold: 0.15});
revealElements.forEach(function (element) {
    observer.observe(element);
});
// Подсветка активной ссылки в меню
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const navObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            navItems.forEach(function (link) {
                link.classList.remove("active");
                if (link.getAttribute("href") === "#" + entry.target.id) {
                    link.classList.add("active");
                }
            });
        }
    });
}, { rootMargin: "-50% 0px -50% 0px"});

sections.forEach(function (section) {
    navObserver.observer(section);
});
// Текущий год в футере
document.querySelector("#year").textContent = new Date().getFullYear();