const apiBase = "https://www.themealdb.com/api/json/v1/1/";

const dataRow = document.getElementById("dataRow");
const overlay = document.getElementById("overlay");
const sideNav = document.querySelector(".side-nav");
const openNavBtn = document.getElementById("openNav");
const closeNavBtn = document.getElementById("closeNav");


// ----------------------
// Side Menu Controls
// ----------------------
openNavBtn.addEventListener("click", () => {
    sideNav.style.left = "0";
});

closeNavBtn.addEventListener("click", () => {
    sideNav.style.left = "-260px";
    overlay.style.display = "none";
});

// Close overlay when clicked
overlay.addEventListener("click", () => {
    
    overlay.style.display = "none";
});


// ----------------------
// Load Default Meals
// ----------------------
async function loadDefaultMeals() {
    const res = await fetch(`${apiBase}search.php?s=`);
    const data = await res.json();
    displayMeals(data.meals.slice(0, 20));
}

loadDefaultMeals();


// ----------------------
// Display Meals
// ----------------------
function displayMeals(list) {
    let html = "";

    list.forEach(meal => {
        html += `
        <div class="col-md-3">
            <div class="meal" onclick="getMealDetails('${meal.idMeal}')">
                <img src="${meal.strMealThumb}" alt="">
                <div class="caption">${meal.strMeal}</div>
            </div>
        </div>`;
    });

    dataRow.innerHTML = html;
}


// ----------------------
// Search Page
// ----------------------
function openSearch() {
    overlay.style.display = "block";

    dataRow.innerHTML = `
    <div class="col-md-6">
        <input id="searchName" type="text" class="form-control bg-transparent text-white"
               placeholder="Search By Name" onkeyup="searchByName(this.value)">
    </div>

    <div class="col-md-6">
        <input id="searchLetter" type="text" maxlength="1"
               class="form-control bg-transparent text-white"
               placeholder="Search By First Letter" onkeyup="searchByLetter(this.value)">
    </div>
    `;
}

async function searchByName(val) {
    if (val === "") return;

    const res = await fetch(`${apiBase}search.php?s=${val}`);
    const data = await res.json();
    displayMeals(data.meals ? data.meals.slice(0, 20) : []);
}

async function searchByLetter(letter) {
    if (letter === "") return;

    const res = await fetch(`${apiBase}search.php?f=${letter}`);
    const data = await res.json();
    displayMeals(data.meals ? data.meals.slice(0, 20) : []);
}



// ----------------------
// Categories
// ----------------------
async function getCategories() {
    overlay.style.display = "none";

    const res = await fetch(`${apiBase}categories.php`);
    const data = await res.json();

    let html = "";
    data.categories.forEach(cat => {
        html += `
        <div class="col-md-3">
            <div class="meal" onclick="getMealsByCategory('${cat.strCategory}')">
                <img src="${cat.strCategoryThumb}" />
                <div class="caption">${cat.strCategory}</div>
            </div>
        </div>`;
    });

    dataRow.innerHTML = html;
}

async function getMealsByCategory(cat) {
    const res = await fetch(`${apiBase}filter.php?c=${cat}`);
    const data = await res.json();
    displayMeals(data.meals.slice(0, 20));
}


// ----------------------
// Area
// ----------------------
async function getAreas() {
    overlay.style.display = "none";

    const res = await fetch(`${apiBase}list.php?a=list`);
    const data = await res.json();

    let html = "";

    data.meals.forEach(area => {
        html += `
        <div class="col-md-3 text-center">
            <div class="meal" onclick="getMealsByArea('${area.strArea}')">
                
                <i class="fa-solid fa-house-laptop"></i>
                <div class="caption">${area.strArea}</div>
            </div>
        </div>`;
    });

    dataRow.innerHTML = html;
}

async function getMealsByArea(area) {
    const res = await fetch(`${apiBase}filter.php?a=${area}`);
    const data = await res.json();
    displayMeals(data.meals.slice(0, 20));
}


// ----------------------
// Ingredients
// ----------------------
async function getIngredients() {
    overlay.style.display = "none";

    const res = await fetch(`${apiBase}list.php?i=list`);
    const data = await res.json();

    let html = "";

    data.meals.slice(0, 20).forEach(item => {
        html += `
        <div class="col-md-3 text-center">
            <div class="meal" onclick="getMealsByIngredient('${item.strIngredient}')">
            <i class="fa-solid fa-drumstick-bite"></i>
                
                <div class="caption">${item.strIngredient}</div>
            </div>
        </div>`;
    });

    dataRow.innerHTML = html;
}

async function getMealsByIngredient(ing) {
    const res = await fetch(`${apiBase}filter.php?i=${ing}`);
    const data = await res.json();
    displayMeals(data.meals.slice(0, 20));
}


// ----------------------
// Contact Form
// ----------------------
function openContact() {
    overlay.style.display = "block";

    dataRow.innerHTML = `
    <div class="col-md-8 offset-md-2">
        <form class="contact-form">

            <input type="text" id="name" class="form-control my-2" placeholder="Name">
            <input type="email" id="email" class="form-control my-2" placeholder="Email">
            <input type="text" id="phone" class="form-control my-2" placeholder="Phone">
            <input type="number" id="age" class="form-control my-2" placeholder="Age">

            

            <input type="password" id="pass" class="form-control my-2" placeholder="Password">
            <input type="password" id="repass" class="form-control my-2" placeholder="Re-Password">

            <button id="submitBtn" class="btn btn-outline-light mt-3" disabled>
                Submit
            </button>

        </form>
    </div>
    `;
}


// ----------------------
// Meal Details
// ----------------------
async function getMealDetails(id) {
    const res = await fetch(`${apiBase}lookup.php?i=${id}`);
    const data = await res.json();

    const meal = data.meals[0];

    dataRow.innerHTML = `
    <div class="col-md-4">
        <img src="${meal.strMealThumb}" class="w-100 rounded" />
        <h2 class="mt-3">${meal.strMeal}</h2>
    </div>

    <div class="col-md-8">
        <h3>Instructions</h3>
        <p>${meal.strInstructions}</p>

        <h4>Area: ${meal.strArea}</h4>
        <h4>Category: ${meal.strCategory}</h4>

        <h3 class="mt-3">Tags:</h3>
        <p>${meal.strTags || "No Tags"}</p>

        <h3>Source:</h3>
        <a href="${meal.strSource}" target="_blank">Meal Source</a>

        <br><br>

        <h3>YouTube:</h3>
        <a href="${meal.strYoutube}" target="_blank">Watch Video</a>
    </div>
    `;
}
