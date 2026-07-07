window.addEventListener("load", function () {

    setTimeout(function () {

        const loader = document.getElementById("loader");

        loader.style.opacity = "0";

        setTimeout(function () {
            loader.style.display = "none";
        }, 800);

    }, 3000);

});
const counters = document.querySelectorAll(".counter");

const speed = 100;

counters.forEach(counter => {

    const updateCount = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = Math.ceil(target / speed);

        if(count < target){

            counter.innerText = count + increment;

            setTimeout(updateCount,20);

        }

        else{

            counter.innerText = target;

        }

    }

    updateCount();

});

// ================================
// LOADING SCREEN
// ================================

