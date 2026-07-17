// LOGIN FUNCTION
function loginUser() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "admin" && password === "1234") {
    window.location.href = "home.html";
    return false; // prevent default form submission
  } else {
    alert("Invalid Username or Password!");
    return false;
  }
}

// RECIPE FINDER FUNCTIONS
async function searchByName() {
  const query = document.getElementById("searchInput").value.trim();
  if (query === "") {
    alert("Enter a dish name!");
    return;
  }
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
  fetchRecipes(url);
}

async function searchByIngredient() {
  const ingredient = document.getElementById("searchInput").value.trim();
  if (ingredient === "") {
    alert("Enter an ingredient!");
    return;
  }
  const url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`;
  fetchRecipes(url);
}

async function searchByCuisine() {
  const cuisine = document.getElementById("cuisineSelect").value;
  if (cuisine === "") {
    alert("Select a cuisine!");
    return;
  }
  const url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${cuisine}`;
  fetchRecipes(url);
}

async function fetchRecipes(url) {
  const container = document.getElementById("recipeContainer");
  container.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(url);
    const data = await response.json();
    container.innerHTML = "";

    if (!data.meals) {
      container.innerHTML = "<p>No recipes found!</p>";
      return;
    }

    data.meals.forEach(meal => {
      const card = document.createElement("div");
      card.className = "recipe-card";
      card.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <h3>${meal.strMeal}</h3>
        <button onclick="viewRecipe('${meal.idMeal}')">View Recipe</button>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    console.error(error);
  }
}

async function viewRecipe(id) {
  const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
  const response = await fetch(url);
  const data = await response.json();
  const meal = data.meals[0];

  const container = document.getElementById("recipeContainer");
  container.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}" width="300">
    <p><b>Category:</b> ${meal.strCategory}</p>
    <p><b>Area:</b> ${meal.strArea}</p>
    <p><b>Instructions:</b> ${meal.strInstructions}</p>
    <a href="${meal.strYoutube}" target="_blank">Watch Video</a><br><br>
    <button onclick="window.location.reload()">Back</button>
  `;
}
