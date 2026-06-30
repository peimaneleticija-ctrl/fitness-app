/* =========================
   GLOBAL SAFE STATE
========================= */

const app = document.getElementById("app");

let workouts = loadWorkoutsFromStorage();

/* =========================
   STORAGE HELPERS
========================= */

let settings = JSON.parse(localStorage.getItem("settings")) || {

    calories: 1800,
    protein: 120,
    carbs: 220,
    fat: 70,
    fiber: 30,
    water: 8,
    steps: 10000

};

let water = JSON.parse(localStorage.getItem("water")) || {
    cups: 0
};

function loadWorkoutsFromStorage() {
    const data = JSON.parse(localStorage.getItem("workouts"));
    return Array.isArray(data) ? data : [];
}

function saveWorkouts() {
    localStorage.setItem("workouts", JSON.stringify(workouts));
}

/* =========================
   SAFE CIRCLE FUNCTION
========================= */

function setCircleProgress(selector, percent){

    const circle = document.querySelector(selector);
    if(!circle) return;

    const radius = 50;
    const circumference = 2 * Math.PI * radius;

    circle.style.strokeDasharray = circumference;

    const offset =
        circumference - (percent / 100) * circumference;

    circle.style.strokeDashoffset = offset;
}

/* =========================
   HOME UPDATE SYSTEM
========================= */

function updateHomeFromWorkouts(){

    let totalSteps = 0;
    let totalTime = 0;

    workouts.forEach(w => {

        totalSteps += w.steps;
        totalTime += w.time;

    });

    document.getElementById("steps").innerText = totalSteps;

    const weekly = document.getElementById("weeklySummary");

    if(weekly){
    weekly.innerText = `${workouts.length} workouts logged`;
}

    const percent = Math.min((totalSteps / settings.steps) * 100, 100);

    setCircleProgress(".activity-ring", percent);

}

/* =========================
   ROUTER
========================= */

function renderPage(page) {

    switch(page) {

        case "home":
            renderHome();
            break;

        case "workout":
            renderWorkout();
            break;

        case "food":
            renderFood();
            break;

        case "recipes":
            renderRecipes();
            break;

        case "motivation":
            renderMotivation();
            break;
         case "activity":
            renderActivity();
            break;

        case "water":
            renderWater();
            break;

        case "settings":
            renderSettings();
            break;

        default:
            renderHome();
            case "nutrition":
    renderNutrition();
    break;
    }
}

window.renderPage = renderPage;

function renderActivity(){

    let totalSteps = 0;
    let totalTime = 0;
    let totalDistance = 0;
    let totalCalories = 0;

    workouts.forEach(w => {

        totalSteps += Number(w.steps) || 0;
        totalTime += Number(w.time) || 0;
        totalDistance += Number(w.distance) || 0;
        totalCalories += Number(w.calories) || 0;

    });

    const percent = Math.min((totalSteps / settings.steps) * 100, 100);

    app.innerHTML = `

    <div class="page activity">

        <h1>Activity Overview</h1>

        <div class="card">

            <div class="macro-grid">

                <div class="macro-box">
                    <h2>${totalSteps}</h2>
                    <p>Steps</p>
                </div>

                <div class="macro-box">
                    <h2>${totalTime}</h2>
                    <p>Minutes Active</p>
                </div>

                <div class="macro-box">
                    <h2>${totalDistance.toFixed(1)} km</h2>
                    <p>Distance</p>
                </div>

                <div class="macro-box">
                    <h2>${totalCalories}</h2>
                    <p>Calories Burned</p>
                </div>

            </div>

        </div>

        <button class="glass-btn" onclick="renderPage('home')">
            ← Back to Home
        </button>

    </div>

    `;

    setTimeout(() => {
        setCircleProgress(".activity-ring", percent);
    }, 50);
}

/* =========================
   HOME PAGE
========================= */

function renderHome() {

app.innerHTML = `

<div class="home-grid">

    <!-- CALORIES -->
    <div class="card comic-card calories-card"
         onclick="renderPage('nutrition')">

        <h2>Calories</h2>

        <div class="circle-wrap">
            <svg viewBox="0 0 120 120">
                <circle class="bg" cx="60" cy="60" r="50"></circle>
                <circle class="progress calories-ring" cx="60" cy="60" r="50"></circle>
            </svg>

            <div class="center-text">
                <h1 id="caloriesLeft">0</h1>
                <p>kcal left</p>
            </div>
        </div>

    </div>


    <!-- ACTIVITY -->
    <div class="card comic-card activity-card"
         onclick="renderPage('activity')">

        <h2>Activity</h2>

        <div class="circle-wrap">
            <svg viewBox="0 0 120 120">
                <circle class="bg" cx="60" cy="60" r="50"></circle>
                <circle class="progress activity-ring" cx="60" cy="60" r="50"></circle>
            </svg>

            <div class="center-text">
                <h1 id="steps">0</h1>
                <p>min active</p>
            </div>
        </div>

    </div>


    <!-- WATER (IMPORTANT: MUST BE HERE, NOT INSIDE WEEKLY) -->
    <div class="card comic-card water-card"
         onclick="renderPage('water')">

        <h2>Water</h2>

        <div class="circle-wrap">
            <svg viewBox="0 0 120 120">
                <circle class="bg" cx="60" cy="60" r="50"></circle>
                <circle class="progress water-ring" cx="60" cy="60" r="50"></circle>
            </svg>

            <div class="center-text">
                <h1 id="homeWaterCount">0</h1>
                <p>cups</p>
            </div>
        </div>

    </div>


   
</div>

`;

    // allow DOM to load before updating circles/text
    setTimeout(() => {

    updateHomeFromWorkouts();
    updateHomeFromFood();
    updateHomeFromWater();

    setCircleProgress(".calories-ring", 0);
    setCircleProgress(".activity-ring", 0);
    setCircleProgress(".water-ring", 0);

}, 50);
}
function renderNutrition() {

    let calories = 0;
    let protein = 0;
    let carbs = 0;
    let fat = 0;
    let fiber = 0;

    foods.forEach(food => {

        calories += food.calories;
        protein += food.protein;
        carbs += food.carbs;
        fat += food.fat;
        fiber += food.fiber;

    });

    
    const remaining = settings.calories - calories;

    app.innerHTML = `

    <div class="page nutrition">

        <h1>Nutrition Overview</h1>

        <div class="card">

            <h2>Today's Calories</h2>

            <h1>${remaining}</h1>

            <p>Calories Remaining</p>

            <hr>

            <div class="macro-grid">

                <div class="macro-box">
                    <h3>${calories}</h3>
                    <p>Calories Eaten</p>
                </div>

                <div class="macro-box">
                    <h3>${protein} g</h3>
                    <p>Protein</p>
                </div>

                <div class="macro-box">
                    <h3>${carbs} g</h3>
                    <p>Carbs</p>
                </div>

                <div class="macro-box">
                    <h3>${fat} g</h3>
                    <p>Fat</p>
                </div>

                <div class="macro-box">
                     <h3>${fiber} g</h3>
                    <p>Fiber</p>
                </div>

            </div>

        </div>

        <button class="glass-btn" onclick="renderPage('home')">

            ← Back to Home

        </button>

    </div>

    `;

}

/* =========================
   WORKOUT PAGE (EXCEL STYLE)
========================= */

function renderWorkout() {

    app.innerHTML = `

    <div class="page workout">
        <div class="card weekly-card">

    <h2>Weekly Workouts</h2>

    <div class="week-grid">

        <div class="day">Mon</div>
        <div class="day">Tue</div>
        <div class="day">Wed</div>
        <div class="day">Thu</div>
        <div class="day">Fri</div>
        <div class="day">Sat</div>
        <div class="day">Sun</div>

        </div>

        <p id="weeklySummary">
        ${workouts.length} workouts logged
        </p>

        </div>



        <h1>Workout Log</h1>

        <div class="table-input">

            <input id="wName" placeholder="Workout" />
            <input id="wCalories" type="number" placeholder="Calories" />
            <input id="wSteps" type="number" placeholder="Steps" />
            <input id="wTime" type="number" placeholder="Time (min)" />
            <input id="wDistance" type="number" placeholder="Distance (km)" />

            <button onclick="addWorkout()">Add</button>

        </div>

        <div class="table">

            <div class="row header">
                <div>Workout</div>
                <div>Calories</div>
                <div>Steps</div>
                <div>Time</div>
                <div>Distance</div>
                <div>Action</div>
            </div>

            <div id="workoutRows"></div>

        </div>

    </div>

    `;

    loadWorkouts();
    updateHomeFromWorkouts();
}

/* =========================
   ADD WORKOUT
========================= */

function addWorkout() {

    const name = document.getElementById("wName").value;
    const calories = Number(document.getElementById("wCalories").value) || 0;
    const steps = Number(document.getElementById("wSteps").value) || 0;
    const time = Number(document.getElementById("wTime").value) || 0;
    const distance = Number(document.getElementById("wDistance").value) || 0;

    if (!name) return;

    workouts.push({
        id: Date.now(),
        name,
        calories,
        steps,
        time,
        distance
    });

    saveWorkouts();
    loadWorkouts();
    updateHomeFromWorkouts();

    document.getElementById("wName").value = "";
    document.getElementById("wCalories").value = "";
    document.getElementById("wSteps").value = "";
    document.getElementById("wTime").value = "";
    document.getElementById("wDistance").value = "";
}

/* =========================
   LOAD WORKOUTS TABLE
========================= */

function loadWorkouts() {

    const container = document.getElementById("workoutRows");
    if (!container) return;

    container.innerHTML = "";

    workouts.forEach(w => {

        container.innerHTML += `

        <div class="row">

            <div>${w.name}</div>
            <div>${w.calories}</div>
            <div>${w.steps}</div>
            <div>${w.time} min</div>
            <div>${w.distance} km</div>

            <div>
                <button onclick="deleteWorkout(${w.id})">🗑</button>
            </div>

        </div>

        `;

    });

    updateHomeFromWorkouts();
}

/* =========================
   DELETE WORKOUT
========================= */

function deleteWorkout(id) {

    workouts = workouts.filter(w => w.id !== id);

    saveWorkouts();
    loadWorkouts();
    updateHomeFromWorkouts();
}

/* =========================
   OTHER PAGES (PLACEHOLDERS)
========================= */
let foods = JSON.parse(localStorage.getItem("foods")) || [];

if (!Array.isArray(foods)) {
    foods = [];
}

function renderFood() {

    app.innerHTML = `

    <div class="page food">

        <h1 class="title">Food Tracker</h1>

        <!-- Today's Nutrition -->

        <div class="card nutrition-summary">

            <h2>Today's Nutrition</h2>

            <div class="nutrition-grid">

                <div class="nutrition-box">
                    <h3 id="totalCalories">0</h3>
                    <p>Calories</p>
                </div>

                <div class="nutrition-box">
                    <h3 id="totalProtein">0 g</h3>
                    <p>Protein</p>
                </div>

                <div class="nutrition-box">
                    <h3 id="totalCarbs">0 g</h3>
                    <p>Carbs</p>
                </div>

                <div class="nutrition-box">
                    <h3 id="totalFat">0 g</h3>
                    <p>Fat</p>
                </div>
                <div class="nutrition-box">
                     <h3 id="totalFiber">0 g</h3>
                     <p>Fiber</p>
                </div>

            </div>

        </div>

        <!-- Input Row -->

        <div class="table-input">

            <input id="fName" type="text" placeholder="Food">

            <select id="fMeal">
                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>
                <option>Snack</option>
            </select>

            <input id="fCalories" type="number" placeholder="Calories">

            <input id="fProtein" type="number" placeholder="Protein">

            <input id="fCarbs" type="number" placeholder="Carbs">

            <input id="fFat" type="number" placeholder="Fat">

            <input id="fFiber" type="number" placeholder="Fiber">

            <button onclick="addFood()">Add</button>

        </div>

        <!-- Food Table -->

        <div class="table food-table">

            <div class="food-row header">

                <div>Food</div>
                <div>Meal</div>
                <div>Calories</div>
                <div>Protein</div>
                <div>Carbs</div>
                <div>Fat</div>
                <div>Fiber</div>
                <div>Action</div>

            </div>

            <div id="foodRows"></div>

        </div>

    </div>

    `;

    loadFood();
}

function saveFoods(){

    localStorage.setItem("foods", JSON.stringify(foods));

}
function addFood(){

    const name = document.getElementById("fName").value;
    const meal = document.getElementById("fMeal").value;

    const calories = Number(document.getElementById("fCalories").value) || 0;
    const protein = Number(document.getElementById("fProtein").value) || 0;
    const carbs = Number(document.getElementById("fCarbs").value) || 0;
    const fat = Number(document.getElementById("fFat").value) || 0;
    const fiber= Number(document.getElementById("fFiber").value);

    if(name === "") return;

    foods.push({

    id: Date.now(),

    name,
    meal,
    calories,
    protein,
    carbs,
    fat,
    fiber

});

    saveFoods();
    loadFood();
    updateHomeFromFood();
}
function loadFood(){

    const container = document.getElementById("foodRows");

    if(!container) return;

    container.innerHTML = "";

    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;
    let totalFiber = 0;
    foods.forEach(food => {

        totalCalories += food.calories;
        totalProtein += food.protein;
        totalCarbs += food.carbs;
        totalFat += food.fat;
        totalFiber += food.fiber;

        container.innerHTML += `

        <div class="food-row">

            <div>${food.name}</div>
            <div>${food.meal}</div>
            <div>${food.calories}</div>
            <div>${food.protein} g</div>
            <div>${food.carbs} g</div>
            <div>${food.fat} g</div>
            <div>${food.fiber} g</div>

            <div class="action-cell">
                <button class="delete-btn" onclick="deleteFood(${food.id})">🗑</button>
            </div>
        </div>

        `;
            updateHomeFromFood();
    });

    document.getElementById("totalCalories").innerText = totalCalories;
    document.getElementById("totalProtein").innerText = totalProtein + " g";
    document.getElementById("totalCarbs").innerText = totalCarbs + " g";
    document.getElementById("totalFat").innerText = totalFat + " g";
    document.getElementById("totalFiber").innerText = totalFiber + " g";

}
function deleteFood(id){

    foods = foods.filter(food => food.id !== id);

    saveFoods();

    loadFood();

    updateHomeFromFood();

}

function renderRecipes() {
    app.innerHTML = `<div class="page"><h1>Recipes</h1><p>Coming soon...</p></div>`;
}

function renderMotivation() {
    app.innerHTML = `<div class="page"><h1>Motivation</h1><p>Coming soon...</p></div>`;
}

/* =========================
   INIT
========================= */

renderPage("home");

function updateHomeFromFood(){

    let totalCalories = 0;

    foods.forEach(food => {
        totalCalories += food.calories;
    });

    const dailyGoal = settings.calories;

    const caloriesLeft = Math.max(dailyGoal - totalCalories, 0);

    const caloriesLeftEl = document.getElementById("caloriesLeft");

    if(caloriesLeftEl){
        caloriesLeftEl.innerText = caloriesLeft;
    }

    // Calculate progress
    const percent = Math.min((totalCalories / dailyGoal) * 100, 100);

    setCircleProgress(".calories-ring", percent);

}
function saveWater(){
    localStorage.setItem("water", JSON.stringify(water));
}
function renderWater() {

    const percent = Math.min((water.cups / settings.water) * 100, 100);

    app.innerHTML = `

    <div class="page water">

        <h1>Water Tracker</h1>

        <div class="card comic-card water-card">

            <h2>Daily Hydration</h2>

            <div class="circle-wrap">

                <svg viewBox="0 0 120 120">

                    <circle class="bg" cx="60" cy="60" r="50"></circle>
                    <circle class="progress water-ring" cx="60" cy="60" r="50"></circle>

                </svg>

                <div class="center-text">

                    <h1 id="waterCount">${water.cups}</h1>
                    <p>cups</p>

                </div>

            </div>

            <p>${water.cups} / ${settings.water} cups</p>

            <div class="water-buttons">

                <button class="glass-btn" onclick="removeWater()">−</button>

                <button class="glass-btn" onclick="addWater()">+</button>

            </div>

        </div>

        <button class="glass-btn"
                onclick="renderPage('home')">

            ← Back to Home

        </button>

    </div>

    `;

    setTimeout(() => {

        setCircleProgress(".water-ring", percent);

    },50);

}

function addWater(){

    if(water.cups < settings.water){

        water.cups++;

    }

    saveWater();

    renderWater();

    updateHomeFromWater();

}

function removeWater(){

    if(water.cups > 0){

        water.cups--;

    }

    saveWater();

    renderWater();

    updateHomeFromWater();

}
function updateHomeFromWater(){

    const el = document.getElementById("homeWaterCount");

    if(el){
        el.innerText = water.cups;
    }

    const percent = Math.min((water.cups / settings.water) * 100, 100);

    setCircleProgress(".water-ring", percent);

}
function addWater(){

    water.cups++;

    saveWater();

    updateHomeFromWater();

    if(document.querySelector(".water")){
        renderWater();
    }
}

function removeWater(){

    water.cups = Math.max(0, water.cups - 1);

    saveWater();

    updateHomeFromWater();

    if(document.querySelector(".water")){
        renderWater();
    }
}

function updateHomeFromWater(){

    const el = document.getElementById("homeWaterCount");

    if(el){
        el.innerText = water.cups;
    }

    // THIS is the missing part 👇
    const percent = Math.min((water.cups / settings.water) * 100, 100);

    setCircleProgress(".water-ring", percent);
}

function renderSettings(){

    app.innerHTML = `

    <div class="page settings">

        <h1>Settings</h1>

        <div class="card settings-card">

            <h2>Daily Goals</h2>

            <div class="settings-grid">

                <label>Calories</label>
                <input
                    id="goalCalories"
                    type="number"
                    value="${settings.calories}">

                <label>Protein (g)</label>
                <input
                    id="goalProtein"
                    type="number"
                    value="${settings.protein}">

                <label>Carbs (g)</label>
                <input
                    id="goalCarbs"
                    type="number"
                    value="${settings.carbs}">

                <label>Fat (g)</label>
                <input
                    id="goalFat"
                    type="number"
                    value="${settings.fat}">

                <label>Fiber (g)</label>
                <input
                    id="goalFiber"
                    type="number"
                    value="${settings.fiber}">

                <label>Water (cups)</label>
                <input
                    id="goalWater"
                    type="number"
                    value="${settings.water}">

                <label>Daily Steps</label>
                <input
                    id="goalSteps"
                    type="number"
                    value="${settings.steps}">

            </div>

            <button
                id="saveSettingsBtn"
                class="glass-btn"
                onclick="saveSettings()">

                Save Goals

            </button>

        </div>

        <button
            class="glass-btn"
            onclick="renderPage('home')">

            ← Back to Home

        </button>

    </div>

    `;

}
function saveSettings(){

    settings.calories = Number(document.getElementById("goalCalories").value);

    settings.protein = Number(document.getElementById("goalProtein").value);

    settings.carbs = Number(document.getElementById("goalCarbs").value);

    settings.fat = Number(document.getElementById("goalFat").value);

    settings.fiber = Number(document.getElementById("goalFiber").value);

    settings.water = Number(document.getElementById("goalWater").value);

    settings.steps = Number(document.getElementById("goalSteps").value);


    localStorage.setItem("settings", JSON.stringify(settings));


    // Success animation
    const btn = document.getElementById("saveSettingsBtn");

    btn.classList.add("saved");
btn.innerText = "✔ Saved!";

   setTimeout(() => {

    btn.classList.remove("saved");
    btn.innerText = "Save Goals";

},1000);


    // Refresh pages if they are currently open
    refreshDashboard();

}
function refreshDashboard(){

    updateHomeFromFood();

    updateHomeFromWorkouts();

    updateHomeFromWater();

}