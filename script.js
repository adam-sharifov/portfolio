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
        description:"My personal website with dark/light mode, animations and a contact form.",
        category:"personal",
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/adam-sharifov/portfolio",
        live:"https://adam-sharifov.github.io/portfolio/"
    },
    {
        title:"Array Tasks",
        description: "College lab: working with one- and two-dimensional arrays.",
        category:"college",
        tags:["HTML", "CSS", "JavaScript"],
        github:"https://github.com/adam-sharifov/arrays-lab",
        live: "https://adam-sharifov.github.io/arrays-lab/"
    },
    {
        title: "Loops Lab",
        description: "College practical work №5: loops and conditions in JavaScript.",
        category: "college",
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/adam-sharifov/loops-lab",
        live: "https://adam-sharifov.github.io/loops-lab/"
    },
    {
        title:"Landing Page",
        description: "A modern landing page with responsive design.",
        category:"personal",
        tags: ["HTML", "CSS"],
        github:"",
        live:""
    },
    {
        title:"Weather App",
        description:"A weather app that shows the forecast for any city.",
        category:"personal",
        tags: ["JavaScript", "API"],
        github:"",
        live:""
    }
];
// Контейнер для карточек 
const projectGrid = document.querySelector(".project-grid")

// Создает ссылку, которая открывается в новый кладке 
function creatLink(url, text) {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = text;
    return link;
}

// Создает карточки для списка проектов
function renderProjects(list) {
    projectGrid.innerHTML = "";
    // Если проектов нет  - показывем сообщение
    if (list.length === 0) {
        projectGrid.innerHTML = '<P class="empty-message">NO projects yet</p>';
        return;
    }

    list.forEach(function(project) {
        const card = document.createElement("article");
        card.classList.add("project-card");

        const category = document.createElement("span");
        category.classList.add("project-category");
        category.textContent = project.category;

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const tags = document.createElement("ul");
        tags.classList.add("project-tags");
        project.tags.forEach(function(tag) {
            const item = document.createElement("li");
            item.textContent = tag;
            tags.appendChild(item);
        });

        const links = document.createElement("div");
        links.classList.add("project-links");
        if (project.github) {
            links.appendChild(creatLink(project.github, "Code"));
        }
        if (project.live) {
            links.appendChild(creatLink(project.live, "Live demo →"));
        }
        if (!project.github && !project.live) {
            links.textContent = "Coming soon";
        }
        card.appendChild(category);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(tags);
        card.appendChild(links);

        projectGrid.appendChild(card);
    });
}
//Показываем все проекты при загрузке
renderProjects(projects);
//Фильтр проектов
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        // Убираем подсветку со всех кнопок и подсвечиваем нажатую
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        //Узнаемб какой фильтервыбран
        const filter = button.dataset.filter;

        // Показываем нужнуые проекты
        if (filter === "all") {
            renderProjects(projects);
        } else {
            const filtered = projects.filter(function(project) {
                return project.category === filter;
            });
            renderProjects(filtered);
        }
    });
});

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
    navObserver.observe(section);
});
// Текущий год в футере
document.querySelector("#year").textContent = new Date().getFullYear();