const buttons = document.querySelectorAll(".nav-btn");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const page = button.dataset.page;

        window.renderPage(page);

        buttons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});

// Home button starts selected
buttons[0].classList.add("active");