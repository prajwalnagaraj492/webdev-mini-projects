var roller = document.querySelector("button.roll");
roller.addEventListener("click", handler)

function handler() {
    roller.classList.add("zoom")
    setTimeout(function () {
        roller.classList.remove("zoom");
    }, 200);
    num = (Math.random() * 6) + 1;
    dis = document.getElementById("displaynum");
    dis.innerHTML = Math.floor(num);
}
