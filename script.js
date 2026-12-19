function openSurprise() {

    const surprise = document.getElementById("surprise");

    surprise.style.display = "block";

    document.querySelector("button").style.display = "none";

    createHearts();
}

function createHearts() {

    const heartContainer = document.getElementById("hearts");

    setInterval(() => {

        const heart = document.createElement("div");

        heart.classList.add("floating-heart");

        heart.innerHTML = ["❤️", "💗", "💕", "💖", "🌸"][
            Math.floor(Math.random() * 5)
        ];

        heart.style.left = Math.random() * 100 + "vw";

        heartContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);

    }, 400);
}
function playMusic() {
    let music = document.getElementById("loveMusic");

    music.play();
}
function playMusic() {

    const music = document.getElementById("loveMusic");

    music.play()
    .then(() => {
        document.getElementById("musicButton").innerHTML = "⏸ Pause Song";
    })
    .catch(error => {
        alert("Music file nahi mil rahi ya play nahi ho pa raha!");
        console.log(error);
    });
}
function playMusic() {
    let music = document.getElementById("loveMusic");

    music.play();
}
function playMusic() {

    const music = document.getElementById("loveMusic");
    const button = document.getElementById("musicButton");

 if (music.paused) {

        music.play();

        button.innerHTML = "⏸ Pause Our Song";
          } else {
        music.pause();

        button.innerHTML = "▶ Play Our Song";
    }
}
function showLetter() {

    const letter = document.getElementById("loveLetter");

    letter.style.display = "block";

    letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}
function yesAnswer() {

    document.getElementById("finalMessage").innerHTML =
    "Yayyy! You are my favourite person forever! ❤️🥰";

    createHearts();
}

function showMessage() {

    document.getElementById("finalMessage").innerHTML =
    "Sending you lots of kisses! 😘💋💗";

    createHearts();
}
