const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultsDiv = document.getElementById("results");

async function searchProducts() {
  const query = searchInput.value.trim();
  if (!query) {
    resultsDiv.innerHTML = "<p>Enter a product name.</p>";
    return;
  }

  resultsDiv.innerHTML = "<p>Searching...</p>";

  try {
    const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) {
      resultsDiv.innerHTML = "<p>Error fetching results.</p>";
      return;
    }

    const data = await response.json();
    renderResults(data.results);
  } catch (err) {
    console.error(err);
    resultsDiv.innerHTML = "<p>Network error.</p>";
  }
}

function renderResults(products) {
  if (!products.length) {
    resultsDiv.innerHTML = "<p>No products found.</p>";
    return;
  }

  let html = "";
  products.forEach(p => {
    html += `
      <div class="product-card">
        <div class="product-name">${p.name}</div>
        <table>
          <tr>
            <th>Seller</th>
            <th>Price</th>
            <th>Link</th>
          </tr>
          ${p.offers.map(o => `
            <tr>
              <td>${o.seller}</td>
              <td>₹${o.price}</td>
              <td><a href="${o.url}" target="_blank">View</a></td>
            </tr>
          `).join("")}
        </table>
      </div>
    `;
  });

  resultsDiv.innerHTML = html;
}

// button click + Enter key
searchBtn.addEventListener("click", searchProducts);
searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    searchProducts();
  }
});
