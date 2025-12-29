const apiKey = "face6295fb17460d926791dee30c26aa"; // 
const newsContainer = document.getElementById("newsContainer");
const searchInput = document.getElementById("searchInput");

// Fetch news based on query
async function fetchNews(query = "technology") {
  // const URL = `https://gnews.io/api/v4/search?q=${query}&lang=en&max=100&token=${apiKey}`;
const url =  `https://gnews.io/api/v4/search?q=${query}&lang=en&max=50&page=2&apikey=${apiKey}`;


  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);

    newsContainer.innerHTML = "";

    if (data.articles.length === 0) {
      newsContainer.innerHTML = "<h2>No news found 😕</h2>";
      return;
    }

    data.articles.forEach((article) => {
      const card = document.createElement("div");
      card.classList.add("news-card");
      card.innerHTML = `
        <img src="${article.image
 || 'https://tse1.mm.bing.net/th/id/OIP.nV-uALZNtYgG1hNNK_sIOwHaDp?pid=Api&P=0&h=180'}" alt="news-image">
        <div class="news-content">
          <h2>${article.title}</h2>
          <p>${article.description || "No description available."}</p>
          <a href="${article.url}" target="_blank">Read Full Article</a>
        </div>
      `;
      newsContainer.appendChild(card);
    });
  } catch (error) {
    newsContainer.innerHTML = `<h2>Error loading news. Please try again later.</h2>`;
  }
}

// Search event
searchInput.addEventListener("input", (e) => {
  if (searchInput.value.trim() !== "") {
    fetchNews(searchInput.value.trim());
  }
});

// Default news on load
fetchNews();
