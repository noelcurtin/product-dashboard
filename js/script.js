const productsDiv = document.getElementById("products");

fetch("https://dummyjson.com/products?limit=0")
  .then((res) => {
    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

    return res.json();
  })
  .then((data) => {
    const selectElement = document.getElementById("number-drop");

    const categoryElement = document.getElementById("category-drop");

    const ratingElement = document.getElementById("min-rating-drop");

    // ==========================================
    // CREATE PRICE OPTIONS
    // ==========================================

    const defaultOption = document.createElement("option");
    defaultOption.value = "all";
    defaultOption.textContent = "All prices";
    selectElement.appendChild(defaultOption);

    const priceOptions = [5, 10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 20000, 40000];

    for (let i = 0; i < priceOptions.length; i++) {
      const option = document.createElement("option");
      option.value = priceOptions[i];
      option.textContent = "$" + priceOptions[i].toFixed(2);
      selectElement.appendChild(option);
    }

    // ==========================================
    // CREATE CATEGORY OPTIONS
    // ==========================================

    const categories = [];

    for (let i = 0; i < data.products.length; i++) {
      if (!categories.includes(data.products[i].category)) {
        categories.push(data.products[i].category);
      }
    }

    function formatCategory(category) {
      return category
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    }

    const option = document.createElement("option");
    option.value = "All";
    option.textContent = "All categories";
    categoryElement.appendChild(option);

    for (let i = 0; i < categories.length; i++) {
      const option = document.createElement("option");
      option.value = categories[i];
      option.textContent = formatCategory(categories[i]);
      categoryElement.appendChild(option);
    }

    // ==========================================
    // CREATE CARDS
    // ==========================================

    function displayProducts(products) {
      let productCards = "";

      for (let i = 0; i < products.length; i++) {
        productCards += `
        <div class="card">
          <img src="${products[i].thumbnail}" alt="${products[i].title}">
          <h3>${products[i].title}</h3>
          ${products[i].brand ? `<p>Brand: ${products[i].brand}</p>` : ""}
          <p>Price: $${products[i].price.toFixed(2)}</p>
          <p>Discount: ${products[i].discountPercentage}%</p>
          <p>Category: ${formatCategory(products[i].category)}</p>
          <p>Rating: ${products[i].rating.toFixed(2)} stars</p>
          <p>Description: ${products[i].description}</p>
          <p>Availability: ${products[i].availabilityStatus}</p>
          <p>Tags: ${products[i].tags.join(", ")}</p>
        </div>
        `;
      }

      productsDiv.innerHTML = productCards;
    }

    // ==========================================
    // FILTER PRODUCTS
    // ==========================================

    function filterProducts() {
      const search = document.getElementById("myInput").value.toLowerCase();

      const filteredProducts = data.products.filter((product) => {
        const matchesPrice =
          selectElement.value === "all" || product.price <= Number(selectElement.value);

        const matchesCategory =
          categoryElement.value === "All" || product.category === categoryElement.value;

        const matchesSearch =
          product.title.toLowerCase().includes(search) ||
          product.description.toLowerCase().includes(search) ||
          product.category.toLowerCase().includes(search) ||
          (product.tags || []).some((tag) => tag.toLowerCase().includes(search)) ||
          (product.brand && product.brand.toLowerCase().includes(search));

        const matchesRating = product.rating >= Number(ratingElement.value);

        return matchesPrice && matchesCategory && matchesRating && matchesSearch;
      });

      productsDiv.innerHTML = "";

      if (filteredProducts.length === 0) {
        productsDiv.innerHTML = `
    <p class="no-results">
      No products found. Try adjusting your filters.
    </p>
  `;
      } else {
        displayProducts(filteredProducts);
      }

      document.getElementById("productCount").textContent = "Showing " + filteredProducts.length;
    }

    filterProducts();

    // ==========================================
    // EVENT LISTENERS
    // ==========================================

    selectElement.addEventListener("change", filterProducts);

    categoryElement.addEventListener("change", filterProducts);

    ratingElement.addEventListener("change", filterProducts);

    // ==========================================
    // SEARCH FIELD
    // ==========================================

    const input = document.getElementById("myInput");

    input.addEventListener("input", filterProducts);
  })
  .catch((error) => {
    console.error("Error fetching products:", error);

    productsDiv.innerHTML = `
      <p class="error-message">
        Sorry, we couldn't load products right now. Please try again later.
      </p>
    `;

    document.getElementById("productCount").textContent = "Products unavailable";
  });
