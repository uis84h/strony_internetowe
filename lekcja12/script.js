"use strict";

const button = document.getElementById("run-btn");
const container = document.getElementById("game-container");
const scoreDisplay = document.getElementById("score");

function moveButton() {
    const maxX = container.clientWidth - button.offsetWidth;
    const maxY = container.clientHeight - button.offsetHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    button.style.left = `${randomX}px`;
    button.style.top = `${randomY}px`;
}
button.addEventListener("mouseover", moveButton);


let score = 0;
const winScore = 10;

button.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = `Kliknięcia: ${score}`;
    if (score >= winScore) {
        alert("Gratulacje! Wygrałeś!");
        score = 0;
        scoreDisplay.textContent = `Kliknięcia: ${score}`;
    }
});