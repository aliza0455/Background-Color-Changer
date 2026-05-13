// Arrow function to generate a random hex color
const getRandomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
};

// Arrow function to change the background color
const changeBackgroundColor = () => {
    const randomColor = getRandomColor();

    // Change body background color
    document.body.style.backgroundColor = randomColor;

    // Display the current color on screen
    document.getElementById("colorDisplay").innerText = 
        "Current Color: " + randomColor;

    // Log to console
    console.log("Background changed to: " + randomColor);
};

// Assign the arrow function to the button's click event using addEventListener
document.getElementById("changeColorButton")
        .addEventListener("click", changeBackgroundColor);