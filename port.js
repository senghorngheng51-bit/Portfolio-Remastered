document.addEventListener("DOMContentLoaded", function() {
    const introBtn = document.getElementById("introductionBtn");
    const eduBtn = document.getElementById("educationBtn");
    const occupationBtn = document.getElementById("occupationBtn");
    const contactBtn = document.getElementById("contactBtn");
    const goUpBtn = document.getElementById("goUpBtn");

    introBtn.onclick = function() {
        window.scroll({
            top: 70,
            behavior: "smooth",
        })
    };

    eduBtn.onclick = function() {
        window.scroll({
            top: 400,
            behavior: "smooth",
        })
    };

    occupationBtn.onclick = function() {
        window.scroll({
            top: 600,
            behavior: "smooth",
        })
    };

    contactBtn.onclick = function() {
        window.scroll({
            top: 800,
            behavior: "smooth",
        })
    };
    
    goUpBtn.onclick = function() {
        window.scroll({
            top: 0,
            behavior: "smooth",
        })
    }
})
