function changeRec() {

    var i=Math.floor(Math.random()*recipes.length)
    document.getElementById("main-content").innerHTML=`<section
        id="recipe-display-section"
        class="bg-white rounded-4 shadow-lg mb-5 border border-warning-subtle overflow-hidden"
        style="max-width: 1280px; margin-left: auto; margin-right: auto"
      >
        <div class="row g-0">
          
          <div
            class="col-lg-5 recipe-image-col-height overflow-hidden position-relative"
          >
            <img
              id="recipe-image"
              class="w-100 h-100 object-fit-cover"
              src="${recipes[i].img}"
              alt="gourmet spaghetti carbonara pasta"
            />

            
            <div
              class="position-absolute top-0 start-0 m-4 bg-white rounded-pill px-3 py-2 shadow-lg"
            >
              <div class="d-flex align-items-center">
                <i
                  class="fa-solid fa-star text-warning me-2"
                  style="font-size: 0.875rem"
                ></i>
                <span
                  class="fw-semibold text-dark me-2"
                  id="rating-average"
                  style="font-size: 1rem"
                  >4.8</span
                >
                <span
                  class="text-muted"
                  id="rating-quantity"
                  style="font-size: 0.75rem"
                  >(234 reviews)</span
                >
              </div>
            </div>

            
            <div
              class="position-absolute bottom-0 start-0 end-0 m-4 p-3 p-md-4 shadow-lg time-overlay-bg"
            >
              <div class="row text-center">
                <div class="col-4">
                  <i
                    class="fa-solid fa-clock text-orange-600 mb-2"
                    style="font-size: 1.5rem"
                  ></i>
                  <p class="small text-muted mb-0">Prep Time</p>
                  <p class="fw-bold text-dark mb-0" id="prep-time-display">
                    15 min
                  </p>
                </div>
                <div class="col-4">
                  <i
                    class="fa-solid fa-fire-burner text-danger mb-2"
                    style="font-size: 1.5rem"
                  ></i>
                  <p class="small text-muted mb-0">Cook Time</p>
                  <p class="fw-bold text-dark mb-0" id="cook-time-display">
                    20 min
                  </p>
                </div>
                <div class="col-4">
                  <i
                    class="fa-solid fa-users text-primary mb-2"
                    style="font-size: 1.5rem"
                  ></i>
                  <p class="small text-muted mb-0">Servings</p>
                  <p class="fw-bold text-dark mb-0" id="servings-display">
                    4 people
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-7 p-4 p-lg-5 h-100 overflow-y-auto">
            <div
              class="d-flex flex-column flex-md-row gap-3 align-items-start justify-content-between mb-4"
            >
              <div>
                <div class="d-flex align-items-center mb-3">
                  <span
                    class="badge rounded-pill px-3 py-2 me-2 badge-green-custom"
                    id="difficulty-badge"
                    >Easy</span
                  >
                  <span
                    class="badge rounded-pill px-3 py-2 badge-blue-custom"
                    id="category-badge"
                    >Italian</span
                  >
                </div>

                <h3
                  class="fs-4 fs-md-2 fw-bold text-dark mb-2"
                  id="recipe-name"
                >
                  Creamy Spaghetti Carbonara
                </h3>
                <p
                  class="text-muted mb-0"
                  style="font-size: 1.125rem"
                  id="recipe-description"
                >
                  A classic Italian pasta dish with eggs, cheese, and pancetta
                </p>
              </div>

              <div class="order-md-2 d-flex gap-2">
                <button
                  class="custom-action-btn border-0"
                  aria-label="Bookmark Recipe"
                >
                  <i class="fa-solid fa-bookmark"></i>
                </button>
                <button
                  class="custom-action-btn border-0"
                  aria-label="Share Recipe"
                >
                  <i class="fa-solid fa-share-nodes"></i>
                </button>
              </div>
            </div>

            
            <div
              id="time-warning"
              class="bg-danger-subtle border-start border-5 border-danger p-3 rounded-3 mb-4 d-none"
            >
              <div class="d-flex align-items-center">
                <i
                  class="fa-solid fa-triangle-exclamation text-danger fs-5 me-3"
                ></i>
                <div>
                  <p class="fw-semibold text-danger mb-1">
                    Extended Preparation Time
                  </p>
                  <p class="small text-danger-emphasis mb-0">
                    This recipe requires more than 45 minutes to prepare. Plan
                    accordingly!
                  </p>
                </div>
              </div>
            </div>

            <!-- Tab Navigation -->
            <div class="border-bottom border-gray-200 mb-4 pb-1">
              <ul class="nav nav-tabs row row-cols-4 border-0" role="tablist">
                <!-- Ingredients Tab -->
                <li class="nav-item col p-0" role="presentation">
                  <button
                    class="nav-link w-100 text-center pb-2 px-0 border-0 border-bottom border-2 text-orange-600 border-orange-600 fw-semibold active"
                    id="ingredients-tab-btn"
                    data-bs-toggle="tab"
                    data-bs-target="#ingredients-tab"
                    type="button"
                    role="tab"
                    aria-controls="ingredients-tab"
                    aria-selected="true"
                  >
                    <i class="fa-solid fa-list-check me-1 me-md-2"></i
                    ><span class="d-inline-block text-truncate"
                      >Ingredients</span
                    >
                  </button>
                </li>
                <!-- Instructions Tab -->
                <li class="nav-item col p-0" role="presentation">
                  <button
                    class="nav-link w-100 text-center pb-2 px-0 border-0 border-bottom border-2 text-muted fw-semibold"
                    id="instructions-tab-btn"
                    data-bs-toggle="tab"
                    data-bs-target="#instructions-tab"
                    type="button"
                    role="tab"
                    aria-controls="instructions-tab"
                    aria-selected="false"
                  >
                    <i class="fa-solid fa-book-open me-1 me-md-2"></i
                    ><span class="d-inline-block text-truncate"
                      >Instructions</span
                    >
                  </button>
                </li>
                <!-- Nutrition Tab -->
                <li class="nav-item col p-0" role="presentation">
                  <button
                    class="nav-link w-100 text-center pb-2 px-0 border-0 border-bottom border-2 text-muted fw-semibold"
                    id="nutrition-tab-btn"
                    data-bs-toggle="tab"
                    data-bs-target="#nutrition-tab"
                    type="button"
                    role="tab"
                    aria-controls="nutrition-tab"
                    aria-selected="false"
                  >
                    <i class="fa-solid fa-chart-pie me-1 me-md-2"></i
                    ><span class="d-inline-block text-truncate">Nutrition</span>
                  </button>
                </li>
                <!-- Tips Tab -->
                <li class="nav-item col p-0" role="presentation">
                  <button
                    class="nav-link w-100 text-center pb-2 px-0 border-0 border-bottom border-2 text-muted fw-semibold"
                    id="tips-tab-btn"
                    data-bs-toggle="tab"
                    data-bs-target="#tips-tab"
                    type="button"
                    role="tab"
                    aria-controls="tips-tab"
                    aria-selected="false"
                  >
                    <i class="fa-solid fa-lightbulb me-1 me-md-2"></i
                    ><span class="d-inline-block text-truncate"
                      >Chef's Tips</span
                    >
                  </button>
                </li>
              </ul>
            </div>

            <!-- Tab Content Containers -->
            <div class="tab-content" style="height: 350px; overflow-y: auto">
              <!-- Ingredients Content -->
              <div
                class="tab-pane fade show active"
                id="ingredients-tab"
                role="tabpanel"
                aria-labelledby="ingredients-tab-btn"
              >
                <div class="ingredients-tab-bg p-4 p-md-5">
                  <ul class="space-y-3 ps-0" id="ingredients-list">
                    <li class="d-flex align-items-start mb-3">
                      <div
                        class="w-20px h-20px bg-orange-600 rounded-circle d-flex align-items-center justify-content-center text-white small fw-bold me-3 flex-shrink-0 mt-1 my-circle"
                        style="width: 24px; height: 24px"
                      >
                        1
                      </div>
                      <span class="text-secondary">12 lasagna sheets</span>
                    </li>
                    <li class="d-flex align-items-start mb-3">
                      <div
                        class="w-20px h-20px bg-orange-600 rounded-circle d-flex align-items-center justify-content-center text-white small fw-bold me-3 flex-shrink-0 mt-1 my-circle"
                        style="width: 24px; height: 24px"
                      >
                        2
                      </div>
                      <span class="text-secondary">500g ground beef</span>
                    </li>
                    <li class="d-flex align-items-start mb-3">
                      <div
                        class="w-20px h-20px bg-orange-600 rounded-circle d-flex align-items-center justify-content-center text-white small fw-bold me-3 flex-shrink-0 mt-1 my-circle"
                        style="width: 24px; height: 24px"
                      >
                        3
                      </div>
                      <span class="text-secondary"> 400g canned tomatoes</span>
                    </li>
                    <li class="d-flex align-items-start mb-3">
                      <div
                        class="w-20px h-20px bg-orange-600 rounded-circle d-flex align-items-center justify-content-center text-white small fw-bold me-3 flex-shrink-0 mt-1 my-circle"
                        style="width: 24px; height: 24px"
                      >
                        4
                      </div>
                      <span class="text-secondary">1 onion, diced</span>
                    </li>
                    <li class="d-flex align-items-start mb-3">
                      <div
                        class="w-20px h-20px bg-orange-600 rounded-circle d-flex align-items-center justify-content-center text-white small fw-bold me-3 flex-shrink-0 mt-1 my-circle"
                        style="width: 24px; height: 24px"
                      >
                        5
                      </div>
                      <span class="text-secondary">2 carrots, diced</span>
                    </li>
                    <li class="d-flex align-items-start mb-3">
                      <div
                        class="w-20px h-20px bg-orange-600 rounded-circle d-flex align-items-center justify-content-center text-white small fw-bold me-3 flex-shrink-0 mt-1 my-circle"
                        style="width: 24px; height: 24px"
                      >
                        6
                      </div>
                      <span class="text-secondary">500ml béchamel sauce</span>
                    </li>
                    <li class="d-flex align-items-start mb-3">
                      <div
                        class="w-20px h-20px bg-orange-600 rounded-circle d-flex align-items-center justify-content-center text-white small fw-bold me-3 flex-shrink-0 mt-1 my-circle"
                        style="width: 24px; height: 24px"
                      >
                        7
                      </div>
                      <span class="text-secondary"
                        >200g mozzarella, grated</span
                      >
                    </li>
                    <li class="d-flex align-items-start mb-3">
                      <div
                        class="w-20px h-20px bg-orange-600 rounded-circle d-flex align-items-center justify-content-center text-white small fw-bold me-3  mt-1 my-circle"
                        style="width: 24px; height: 24px"
                      >
                        8
                      </div>
                      <span class="text-secondary">100g parmesan cheese</span>
                    </li>
                    <li class="d-flex align-items-start mb-3">
                      <div
                        class="w-20px h-20px bg-orange-600 rounded-circle d-flex align-items-center justify-content-center text-white small fw-bold me-3  mt-1 my-circle"
                        style="width: 24px; height: 24px"
                      >
                        9
                      </div>
                      <span class="text-secondary"> Fresh basil</span>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- Instructions Content -->
              <div
                class="tab-pane fade"
                id="instructions-tab"
                role="tabpanel"
                aria-labelledby="instructions-tab-btn"
              >
                <div class="d-flex flex-column gap-3" id="instructions-list">
                  <div class="d-flex align-items-start">
                    <div class="instruction-step-icon me-4">1</div>
                    <div class="flex-grow-1 pt-2">
                      <p class="text-secondary mb-0">Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.</p>
                    </div>
                  </div>
                  <div class="d-flex align-items-start">
                    <div class="instruction-step-icon me-4">2</div>
                    <div class="flex-grow-1 pt-2">
                      <p class="text-secondary mb-0">Cook lasagna sheets according to package directions. Drain and set aside.</p>
                    </div>
                  </div>
                  <div class="d-flex align-items-start">
                    <div class="instruction-step-icon me-4">3</div>
                    <div class="flex-grow-1 pt-2">
                      <p class="text-secondary mb-0">Preheat oven to 180°C (350°F).</p>
                    </div>
                  </div>
                  <div class="d-flex align-items-start">
                    <div class="instruction-step-icon me-4">4</div>
                    <div class="flex-grow-1 pt-2">
                      <p class="text-secondary mb-0">In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.</p>
                    </div>
                  </div>
                  <div class="d-flex align-items-start">
                    <div class="instruction-step-icon me-4">5</div>
                    <div class="flex-grow-1 pt-2">
                      <p class="text-secondary mb-0">Top final layer with béchamel, mozzarella, and parmesan cheese.</p>
                    </div>
                  </div>
                  <div class="d-flex align-items-start">
                    <div class="instruction-step-icon me-4">6</div>
                    <div class="flex-grow-1 pt-2">
                      <p class="text-secondary mb-0">Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.</p>
                    </div>
                  </div>
                  
                </div>
              </div>

              <!-- Nutrition Content -->
              <div
                class="tab-pane fade"
                id="nutrition-tab"
                role="tabpanel"
                aria-labelledby="nutrition-tab-btn"
              >
                <div class="row row-cols-1 row-cols-md-2 g-3">
                  <div class="col">
                    <div
                      class="d-flex align-items-center justify-content-between p-3 bg-light rounded-3"
                    >
                      <div class="d-flex align-items-center">
                        <div
                          class="bg-warning-subtle rounded-3 d-flex align-items-center justify-content-center me-3"
                          style="width: 40px; height: 40px"
                        >
                          <i class="fa-solid fa-fire text-warning"></i>
                        </div>
                        <span class="text-secondary fw-medium small"
                          >Calories</span
                        >
                      </div>
                      <span class="fs-5 fw-bold text-dark" id="calories-value"
                        >520 kcal</span
                      >
                    </div>
                  </div>
                  <div class="col">
                    <div
                      class="d-flex align-items-center justify-content-between p-3 bg-light rounded-3"
                    >
                      <div class="d-flex align-items-center">
                        <div
                          class="bg-primary-subtle rounded-3 d-flex align-items-center justify-content-center me-3"
                          style="width: 40px; height: 40px"
                        >
                          <i class="fa-solid fa-dumbbell text-primary"></i>
                        </div>
                        <span class="text-secondary fw-medium small"
                          >Protein</span
                        >
                      </div>
                      <span class="fs-5 fw-bold text-dark" id="protein-value"
                        >28g</span
                      >
                    </div>
                  </div>
                  <!-- More nutrition items -->
                  <div class="col">
                    <div
                      class="d-flex align-items-center justify-content-between p-3 bg-light rounded-3"
                    >
                      <div class="d-flex align-items-center">
                        <div
                          class="bg-warning-subtle rounded-3 d-flex align-items-center justify-content-center me-3"
                          style="width: 40px; height: 40px"
                        >
                          <i class="fa-solid fa-wheat-awn text-warning"></i>
                        </div>
                        <span class="text-secondary fw-medium small"
                          >Carbohydrates</span
                        >
                      </div>
                      <span class="fs-5 fw-bold text-dark" id="carbs-value"
                        >62g</span
                      >
                    </div>
                  </div>
                  <div class="col">
                    <div
                      class="d-flex align-items-center justify-content-between p-3 bg-light rounded-3"
                    >
                      <div class="d-flex align-items-center">
                        <div
                          class="bg-danger-subtle rounded-3 d-flex align-items-center justify-content-center me-3"
                          style="width: 40px; height: 40px"
                        >
                          <i class="fa-solid fa-droplet text-danger"></i>
                        </div>
                        <span class="text-secondary fw-medium small">Fat</span>
                      </div>
                      <span class="fs-5 fw-bold text-dark" id="fat-value"
                        >18g</span
                      >
                    </div>
                  </div>
                  <div class="col">
                    <div
                      class="d-flex align-items-center justify-content-between p-3 bg-light rounded-3"
                    >
                      <div class="d-flex align-items-center">
                        <div
                          class="bg-success-subtle rounded-3 d-flex align-items-center justify-content-center me-3"
                          style="width: 40px; height: 40px"
                        >
                          <i class="fa-solid fa-seedling text-success"></i>
                        </div>
                        <span class="text-secondary fw-medium small"
                          >Fiber</span
                        >
                      </div>
                      <span class="fs-5 fw-bold text-dark" id="fiber-value"
                        >3g</span
                      >
                    </div>
                  </div>
                  <div class="col">
                    <div
                      class="d-flex align-items-center justify-content-between p-3 bg-light rounded-3"
                    >
                      <div class="d-flex align-items-center">
                        <div
                          class="bg-secondary-subtle rounded-3 d-flex align-items-center justify-content-center me-3"
                          style="width: 40px; height: 40px"
                        >
                          <i class="fa-solid fa-cube text-secondary"></i>
                        </div>
                        <span class="text-secondary fw-medium small"
                          >Sodium</span
                        >
                      </div>
                      <span class="fs-5 fw-bold text-dark" id="sodium-value"
                        >680mg</span
                      >
                    </div>
                  </div>
                </div>
              </div>

              <!-- Tips Content -->
              <div
                class="tab-pane fade"
                id="tips-tab"
                role="tabpanel"
                aria-labelledby="tips-tab-btn"
              >
                <div class="d-flex flex-column gap-3" id="tips-list">
                  <div
                    class="d-flex align-items-start p-3 bg-warning-subtle rounded-3 border-start border-4 border-warning"
                  >
                    <i
                      class="fa-solid fa-check-circle my-true fs-5 me-3 mt-1"
                    ></i>
                    <p class="text-secondary mb-0">
                      Use room temperature eggs for a smoother sauce consistency
                    </p>
                  </div>
                  <div
                    class="d-flex align-items-start p-3 bg-warning-subtle rounded-3 border-start border-4 border-warning"
                  >
                    <i
                      class="fa-solid fa-check-circle my-true fs-5 me-3 mt-1"
                    ></i>
                    <p class="text-secondary mb-0">
                      Don't skip the resting time after baking
                    </p>
                  </div>
                  <div
                    class="d-flex align-items-start p-3 bg-warning-subtle rounded-3 border-start border-4 border-warning"
                  >
                    <i
                      class="fa-solid fa-check-circle my-true fs-5 me-3 mt-1"
                    ></i>
                    <p class="text-secondary mb-0">
                      Use fresh pasta sheets for best texture
                    </p>
                  </div>
                  <div
                    class="d-flex align-items-start p-3 bg-warning-subtle rounded-3 border-start border-4 border-warning"
                  >
                    <i
                      class="fa-solid fa-check-circle my-true fs-5 me-3 mt-1"
                    ></i>
                    <p class="text-secondary mb-0">
                      Freeze leftovers in individual portions
                    </p>
                  </div>
                </div>
              </div>
            </div>

            
            <div
              class="d-flex align-items-center mt-4 pt-4 border-top border-light-subtle"
            >
              <button
                id="try-another-btn" onclick="changeRec()"
                class="btn btn-gradient-orange text-white px-4 px-md-5 py-2 py-md-3 rounded-3 fw-semibold shadow-lg text-sm md:text-base"
              >
                <i class="fa-solid fa-rotate me-1 me-md-2"></i>Try Another
                Recipe
              </button>
            </div>
          </div>
        </div>
      </section>`
}


const recipes = [
  {
    title: "French Onion Soup",
    img: "./images/tacos.avif",
    description: "kkkkkkkkkkkkkkkkkkkkkkkk",
    rating: 4.7,
    reviews: 267,
    prepTime: 60,
    cookTime: "60 min",
    servings: 4,
    level: "Intermediate",
    cuisine: "Mediterranean",
    ingredients: [
      "4 large onions, thinly sliced",
      "1/2 cup white wine",
      "1 liter beef broth",
      "4 tablespoons butter",
    ],
    instruction: [
      "Melt butter in a large pot and caramelize onions for 40 minutes.",
      "Add white wine and deglaze the pot.",
      "Add beef broth, bay leaves, and thyme. Simmer 20 minutes.",
      "Toast baguette slices.",
      "Top soup with bread and cheese, then broil 3-5 minutes.",
    ],
    nutrition: {
      calories: 380,
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg",
    },
  },

  {
    title: "Chicken Alfredo Pasta",
    rating: 4.8,
    reviews: 421,
    img: "./images/bolognese.avif",
    description: "ssssssssssssssssssssssssssssssssss",
    prepTime: 40,
    cookTime: "30 min",
    servings: 3,
    level: "Easy",
    cuisine: "Italian",
    ingredients: [
      "250g fettuccine pasta",
      "2 chicken breasts, sliced",
      "1 cup heavy cream",
      "1 cup grated parmesan",
      "2 tablespoons butter",
    ],
    instruction: [
      "Cook pasta until al dente.",
      "Sauté chicken until golden.",
      "Melt butter, add cream and parmesan to form sauce.",
      "Mix pasta with sauce and chicken.",
      "Serve hot with parsley.",
    ],
    nutrition: {
      calories: 520,
      protein: "32g",
      carbs: "45g",
      fat: "22g",
      fiber: "3g",
      sodium: "640mg",
    },
  },

  {
    title: "Beef Tacos",
    rating: 4.2,
    reviews: 310,
    img: "./images/curry.avif",
    description: "iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii",
    prepTime: 50,
    cookTime: "15 min",
    servings: 4,
    level: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "500g ground beef",
      "1 packet taco seasoning",
      "8 small tortillas",
      "1 cup shredded lettuce",
      "1 cup cheddar cheese",
    ],
    instruction: [
      "Brown beef in a skillet.",
      "Add taco seasoning and water; let simmer.",
      "Warm tortillas.",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Serve immediately.",
    ],
    nutrition: {
      calories: 290,
      protein: "20g",
      carbs: "28g",
      fat: "12g",
      fiber: "2g",
      sodium: "760mg",
    },
  },

  {
    title: "Vegetable Stir Fry",
    rating: 4.6,
    reviews: 189,
    img: "./images/salmon.avif",
    description: "jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj",
    prepTime: 20,
    cookTime: "10 min",
    servings: 2,
    level: "Easy",
    cuisine: "Asian",
    ingredients: [
      "1 bell pepper, sliced",
      "1 carrot, sliced",
      "1 broccoli head, chopped",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil",
    ],
    instruction: [
      "Heat oil in a wok.",
      "Add garlic then vegetables; stir fry 5 minutes.",
      "Add soy sauce and sesame oil.",
      "Cook another 2 minutes.",
      "Serve over rice or noodles.",
    ],
    nutrition: {
      calories: 210,
      protein: "8g",
      carbs: "32g",
      fat: "6g",
      fiber: "5g",
      sodium: "540mg",
    },
  },

  {
    title: "Margherita Pizza",
    rating: 4.9,
    reviews: 502,
    img: "./images/quinoabowl.avif",
    description: "oooooooooooooooooooooooooooooooooooo",
    prepTime: 25,
    cookTime: "15 min",
    servings: 2,
    level: "Intermediate",
    cuisine: "Italian",
    ingredients: [
      "1 pizza dough",
      "1/2 cup tomato sauce",
      "200g fresh mozzarella",
      "Fresh basil leaves",
      "1 tablespoon olive oil",
    ],
    instruction: [
      "Spread pizza dough on a tray.",
      "Add tomato sauce evenly.",
      "Place mozzarella slices and basil.",
      "Bake at high heat for 12–15 minutes.",
      "Drizzle olive oil before serving.",
    ],
    nutrition: {
      calories: 430,
      protein: "19g",
      carbs: "50g",
      fat: "14g",
      fiber: "3g",
      sodium: "720mg",
    },
  },
];