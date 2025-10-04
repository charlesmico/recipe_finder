{
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const results = document.getElementById("results");
  const modal = document.getElementById("modal");
  const closeModal = document.getElementById("closeModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalImg = document.getElementById("modalImg");
  const modalInstructions = document.getElementById("modalInstructions");
  const modalVideo = document.getElementById("modalVideo");

  searchBtn.addEventListener("click", fetchRecipes);
  searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") fetchRecipes();
  });

  // Fetch recipes based on search
  function fetchRecipes() {
    const query = searchInput.value.trim();
    if (!query) return;
    results.innerHTML =
      "<p class='text-center w-full col-span-full text-gray-600'>Searching...</p>";

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.meals) {
          results.innerHTML =
            "<p class='text-center w-full col-span-full text-gray-600'>No recipes found.</p>";
          return;
        }
        displayRecipes(data.meals);
      })
      .catch((err) => {
        console.error(err);
        results.innerHTML =
          "<p class='text-center w-full col-span-full text-red-600'>Error fetching recipes.</p>";
      });
  }

  // Display recipes in grid
  function displayRecipes(meals) {
    results.innerHTML = "";
    meals.forEach((meal) => {
      const card = document.createElement("div");
      card.className =
        "bg-white rounded-xl shadow hover:shadow-lg overflow-hidden cursor-pointer transition";
      card.innerHTML = `
          <img src="${meal.strMealThumb}" alt="${
        meal.strMeal
      }" class="w-full h-48 object-cover">
          <div class="p-4">
            <h3 class="text-lg font-semibold">${meal.strMeal}</h3>
            <p class="text-gray-600 text-sm mt-1">${meal.strArea || ""} • ${
        meal.strCategory || ""
      }</p>
          </div>
        `;
      card.addEventListener("click", () => openModal(meal));
      results.appendChild(card);
    });
  }

  // Open modal with recipe details
  function openModal(meal) {
    modalTitle.textContent = meal.strMeal;
    modalImg.src = meal.strMealThumb;
    modalInstructions.textContent = meal.strInstructions;
    modalVideo.href = meal.strYoutube || "#";
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  });

  // Load default recipes on page load
  function loadDefaultRecipes() {
    results.innerHTML =
      "<p class='text-center w-full col-span-full text-gray-600'>Loading popular recipes...</p>";
    // 'a' returns a wide range of meals for variety
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=a")
      .then((res) => res.json())
      .then((data) => {
        if (data.meals) displayRecipes(data.meals);
        else
          results.innerHTML =
            "<p class='text-center w-full col-span-full text-gray-600'>No default recipes found.</p>";
      })
      .catch((err) => {
        console.error(err);
        results.innerHTML =
          "<p class='text-center w-full col-span-full text-red-600'>Error loading recipes.</p>";
      });
  }

  // Automatically show foods when the page opens
  window.addEventListener("DOMContentLoaded", loadDefaultRecipes);
}
