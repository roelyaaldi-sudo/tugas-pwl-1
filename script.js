window.addEventListener("scroll", reveal);

function reveal() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(section => {
        const windowHeight = window.innerHeight;
        const elementTop = section.getBoundingClientRect().top;
        const visible = 100;

        if (elementTop < windowHeight - visible) {
            section.classList.add("active");
        }
    });
}
