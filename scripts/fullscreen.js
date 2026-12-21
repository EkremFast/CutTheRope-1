(function () {
    var gameContainer = document.getElementById("gameContainer");
    var gameArea = document.getElementById("gameArea");
    var body = document.body;

    function resizeGame() {
        var width = body.classList.contains("ui-768") ? 768 : 1024;
        var height = width * 9 / 16;
        var scale = Math.min(window.innerWidth / width, window.innerHeight / height);

        gameContainer.style.width = window.innerWidth + "px";
        gameContainer.style.height = window.innerHeight + "px";
        gameArea.style.left = Math.round((window.innerWidth - width * scale) / 2) + "px";
        gameArea.style.top = Math.round((window.innerHeight - height * scale) / 2) + "px";
        gameArea.style.transform = "scale(" + scale + ")";
        gameArea.style.transformOrigin = "top left";
    }

    window.addEventListener("resize", resizeGame);
    new MutationObserver(resizeGame).observe(body, {
        attributes: true,
        attributeFilter: ["class"]
    });
    resizeGame();
})();
