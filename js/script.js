const productsDiv = document.getElementById("products");

fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    const selectElement = document.getElementById("number-drop");

    const categoryElement = document.getElementById("category-drop");

    // ==========================================
    // CREATE PRICE OPTIONS
    // ==========================================

    const defaultOption = document.createElement("option");
    defaultOption.value = "all";
    defaultOption.textContent = "All prices";
    selectElement.appendChild(defaultOption);

    for (let i = 5; i <= 125; i += 5) {
      const option = document.createElement("option");
      option.value = i;
      option.textContent = "$" + i;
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

    const option = document.createElement("option");
    option.value = "All";
    option.textContent = "All";
    categoryElement.appendChild(option);

    for (let i = 0; i < categories.length; i++) {
      const option = document.createElement("option");
      option.value = categories[i];
      option.textContent = categories[i];
      categoryElement.appendChild(option);
    }

    // ==========================================
    // CREATE CARDS
    // ==========================================

    function displayProducts(products) {
      for (let i = 0; i < products.length; i++) {
        productsDiv.innerHTML += `
          <div class="card">
            <img src="${products[i].thumbnail}" alt="${products[i].title}">
            <h3>${products[i].title}</h3>
            ${products[i].brand ? `<p>Brand: ${products[i].brand}</p>` : ""}
            <p>Price: $${products[i].price}</p>
            <p>Discount: ${products[i].discountPercentage}%</p>
            <p>Category: ${products[i].category}</p>
            <p>Rating: ${products[i].rating}</p>
            <p>Description: ${products[i].description}</p>
            <p>Stock: ${products[i].availabilityStatus}</p>
            <p>Tags: ${products[i].tags.join(", ")}</p>
          </div>
        `;
      }
    }

    // ==========================================
    // FILTER PRODUCTS
    // ==========================================

    function filterProducts() {
      const search = document.getElementById("myInput").value.toLowerCase();

      const filteredProducts = data.products.filter((product) => {
        const matchesPrice = selectElement.value === "all" || product.price <= Number(selectElement.value);

        const matchesCategory = categoryElement.value === "All" || product.category === categoryElement.value;

        const matchesSearch = product.title.toLowerCase().includes(search) || product.description.toLowerCase().includes(search) || (product.tags || []).some((tag) => tag.toLowerCase().includes(search)) || (product.brand && product.brand.toLowerCase().includes(search));

        return matchesPrice && matchesCategory && matchesSearch;
      });

      productsDiv.innerHTML = "";
      displayProducts(filteredProducts);

      document.getElementById("productCount").innerHTML = "Showing " + filteredProducts.length;
    }

    filterProducts();

    // ==========================================
    // EVENT LISTENERS
    // ==========================================

    selectElement.addEventListener("change", filterProducts);

    categoryElement.addEventListener("change", filterProducts);

    // ==========================================
    // SEARCH FIELD
    // ==========================================

    const input = document.getElementById("myInput");

    input.addEventListener("input", filterProducts);
  });
