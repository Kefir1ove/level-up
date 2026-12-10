document.addEventListener("DOMContentLoaded", () => {
    const favoriteButtons = document.querySelectorAll(".favorite-btn");
    const counter = document.getElementById("favorites-count");

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    function updateCounter() {
        if (counter) {
            counter.textContent = favorites.length;
        }
    }

    function updateButtons() {
        favoriteButtons.forEach(button => {
            const game = button.dataset.game;
            const isFavorite = favorites.includes(game);

            button.classList.toggle("favorited", isFavorite);
            button.textContent = isFavorite
                ? "♥ Added to Favorites"
                : "♡ Add to Favorites";
        });
    }

    favoriteButtons.forEach(button => {
        button.addEventListener("click", () => {
            const game = button.dataset.game;

            if (favorites.includes(game)) {
                favorites = favorites.filter(item => item !== game);
            } else {
                favorites.push(game);
            }

            localStorage.setItem("favorites", JSON.stringify(favorites));

            updateButtons();
            updateCounter();
        });
    });

    updateButtons();
    updateCounter();
});