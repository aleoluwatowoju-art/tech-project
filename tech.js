const nav = document.querySelector("nav")
const navMenu = document.querySelector("nav .menu")
const services = document.querySelector("#services")
const filterButtons = document.querySelectorAll(".portfolio-btn .btn-blue")
const portfolioCards = document.querySelectorAll(".portfolio-img-card")
const menuIcon = document.querySelector(".menu-icon img")




window.addEventListener("scroll", () => {
    nav.classList.toggle("active", window.scrollY > 50)
    services.classList.toggle("active", window.scrollY > services.offsetTop)
})


menuIcon.addEventListener("click", () => {
    navMenu.classList.toggle("active")
    if (navMenu.classList.contains("active")) {
        menuIcon.src = "../project2/assets/x-solid-full.svg"
    } else {
        menuIcon.src = "../project2/assets/bars-solid-full.svg"
    }
})






filterButtons.forEach(button => {
    // console.log(button)
    button.addEventListener("click", () => {

        const filterValue = button.dataset.filter;
        // console.log(filterValue)

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        portfolioCards.forEach(card => {
            const cardCategory = card.dataset.category;

            if (filterValue === "all" || cardCategory === filterValue) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });

    });
});

const faqitems = document.querySelectorAll(".faq-item");
faqitems.forEach(item => {
    const heading = item.querySelector("h2");
    heading.addEventListener("click", () => {
        item.classList.toggle("active");
    });
});