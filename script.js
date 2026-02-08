function greetBtn() {
        const name = document.getElementById("nameInput").value;
        const greeting = document.getElementById("greeting");

        if (name !== "") {
            greeting.innerText = "Hello, " + name;
        } else {
                greeting.innerText = "Hello";
        }
}

        
function fillColor(element, color) {
            element.style.backgroundColor = color;

            if (color === "yellow") {
                element.style.color = "black";
            } else {
                 element.style.color = "white";
            }
}