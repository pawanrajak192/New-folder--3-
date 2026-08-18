// 1. API Key aur URL Change karein
const API_KEY = "8388a7a299e1bc5dd14ab5f7d792bd5b"; // Apni GNews.io wali API Key yahan dalein
const url = "https://gnews.io/api/v4/search?q=";

window.addEventListener("load", () => {
    fetchNews("India");
});

function reload() {
    window.location.reload();
}

async function fetchNews(query) {
    try {
        // GNews API Endpoint URL
        const res = await fetch(
            `${url}${encodeURIComponent(query)}&lang=en&apikey=${API_KEY}`
        );

        const data = await res.json();

        if (!res.ok) {
            console.error("API Error:", data);
            alert(data.errors?.[0] || "Unable to fetch news.");
            return;
        }

        bindData(data.articles || []);

    } catch (error) {
        console.error("Fetch Error:", error);
        alert("Something went wrong while fetching news.");
    }
}

function bindData(articles) {
    const cardsContainer = document.getElementById("cards-container");
    const newsCardTemplate = document.getElementById("template-news-card");

    cardsContainer.innerHTML = "";

    if (!articles.length) {
        cardsContainer.innerHTML = "<h2>No news found.</h2>";
        return;
    }

    articles.forEach((article) => {
        // GNews API mein 'image' hota hai ('urlToImage' nahi)
        if (!article.image) return;

        const cardClone = newsCardTemplate.content.cloneNode(true);

        fillDataInCard(cardClone, article);

        cardsContainer.appendChild(cardClone);
    });
}

function fillDataInCard(cardClone, article) {
    const newsImg = cardClone.querySelector("#news-img");
    const newsTitle = cardClone.querySelector("#news-title");
    const newsSource = cardClone.querySelector("#news-source");
    const newsDesc = cardClone.querySelector("#news-desc");

    // GNews Image Key
    newsImg.src = article.image;

    newsImg.onerror = () => {
        newsImg.style.display = "none";
    };

    newsTitle.innerHTML = article.title || "No title available";

    newsDesc.innerHTML =
        article.description || "No description available";

    const date = new Date(article.publishedAt).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
    });

    newsSource.innerHTML =
        `${article.source?.name || "Unknown Source"} · ${date}`;

    cardClone.firstElementChild.addEventListener("click", () => {
        window.open(article.url, "_blank");
    });
}

let curSelectedNav = null;

function onNavItemClick(id) {
    fetchNews(id);

    const navItem = document.getElementById(id);

    curSelectedNav?.classList.remove("active");

    curSelectedNav = navItem;

    curSelectedNav.classList.add("active");
}

const searchButton = document.getElementById("search-button");
const searchText = document.getElementById("search-text");

searchButton.addEventListener("click", () => {
    const query = searchText.value.trim();

    if (!query) return;

    fetchNews(query);

    curSelectedNav?.classList.remove("active");
    curSelectedNav = null;
});

searchText.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchButton.click();
    }
});