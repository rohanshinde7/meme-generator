document.getElementById("search-image").addEventListener("click", async () => {
  const query = document.getElementById("search-input").value.trim();
  if (!query) return alert("Please enter a search term");

  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "<p>🔍 Searching...</p>";

  try {
    const res = await fetch(`/.netlify/functions/api/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error(`Server error: ${res.status}`);

    const images = await res.json();
    resultDiv.innerHTML = "";

    if (images.length === 0) {
      resultDiv.innerHTML = "<p>No results found.</p>";
      return;
    }

    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      const imageElement = document.createElement("img");
      imageElement.src = img.url;
      imageElement.alt = img.alt;
      imageElement.style.width = "150px";

      imageElement.addEventListener("click", () => {
        document.getElementById("selected-image").src = img.url;
      });

      resultDiv.appendChild(imageElement);
    }
  } catch (error) {
    console.error("Error fetching images:", error);
    resultDiv.innerHTML = `<p style="color:red;">❌ ${error.message}</p>`;
  }
});
