const searchInput = document.getElementById("episodeSearch");
const searchButton = document.getElementById("searchButton");
const episodeCards = document.querySelectorAll(".episode-card");
const noResults = document.getElementById("noResults");

searchButton.addEventListener("click", function () {
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    episodeCards.forEach(function (card) {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const topic = card.querySelector(".episode-topic").textContent.toLowerCase();

        const matches = title.includes(searchText) || topic.includes(searchText);

        card.style.display = matches ? "" : "none";

        if (matches) {
            visibleCount++;
        }
    });

    noResults.style.display = visibleCount === 0 ? "block" : "none";
});






