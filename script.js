// Extra Food Animation
lottie.loadAnimation({
    container: document.getElementById("food-animation"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: "Animation/Burger.lottie"
});

// Background Music
let music = document.getElementById("bg-music");
let musicButton = document.getElementById("music-button");

musicButton.addEventListener("click", function() {

    if (music.paused) {
        music.play();
        musicButton.textContent = "🔇 Pause Music";
    }
    else {
        music.pause();
        musicButton.textContent = "🔊 Play Music";
    }

});
