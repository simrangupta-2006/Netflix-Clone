document.addEventListener("DOMContentLoaded", () => {

    const movieCards = document.querySelectorAll(".movie-card");

    movieCards.forEach(card => {
        card.addEventListener("click", () => {

            let title = card.innerText.trim();

            if (title === "") {
                title = "This Movie";
            }

            alert("🎬 You selected: " + title);
        });
    });

});