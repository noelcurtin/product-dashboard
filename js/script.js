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

    // const categories = [
    //   ...new Set(data.products.map((product) => product.category)),
    // ];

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

    // Create category options
    for (let i = 0; i < categories.length; i++) {
      const option = document.createElement("option");
      option.value = categories[i];
      option.textContent = categories[i];
      categoryElement.appendChild(option);
    }

    // ==========================================
    // CREATE CARDS
    // ==========================================

    //   function displayProducts(products) {
    //     for (let i = 0; i < products.length; i++) {
    //       if (products[i].price < Number(selectElement.value)) {
    //         productsDiv.innerHTML += `
    //   <div class="card">
    //   <img src="${products[i].thumbnail}" alt="${products[i].title}">
    //     <h3>${products[i].title}</h3>
    //     <p>Price: $${products[i].price}</p>
    //     <p>Category: ${products[i].category}</p>
    //     <p>Rating: ${products[i].rating}</p>
    //     <p>Description: ${products[i].description}</p>
    //   </div>
    // `;
    //       }
    //     }
    //   }

    //   displayProducts(data.products);

    //   selectElement.addEventListener("change", () => {
    //     productsDiv.innerHTML = "";
    //     displayProducts(data.products);
    //   });
    // });

    function displayProducts(products) {
      for (let i = 0; i < products.length; i++) {
        productsDiv.innerHTML += `
          <div class="card">
            <img src="${products[i].thumbnail}" alt="${products[i].title}">
            <h3>${products[i].title}</h3>
            <p>Price: $${products[i].price}</p>
            <p>Category: ${products[i].category}</p>
            <p>Rating: ${products[i].rating}</p>
            <p>Description: ${products[i].description}</p>
          </div>
        `;
      }
    }

    // ==========================================
    // FILTER PRICES
    // ==========================================

    // Display initial filtered products
    // const filteredProducts = data.products.filter((product) => {
    //   return product.price < Number(selectElement.value);
    // });

    // document.getElementById("productCount").innerHTML =
    //   "Showing " + filteredProducts.length;

    // displayProducts(filteredProducts);

    // ==========================================
    // FILTER CATEGORIES
    // ==========================================

    // Display initial filtered products
    // const filteredCategories = data.products.filter((product) => {
    //   return product.category == categoryElement.value;
    // });

    // displayProducts(filteredCategories);

    // ==========================================
    // DROPDOWN CHANGES
    // ==========================================

    // Filter again whenever the dropdown changes
    // selectElement.addEventListener("change", () => {
    //   productsDiv.innerHTML = "";

    //   const filteredProducts = data.products.filter((product) => {
    //     return product.price < Number(selectElement.value);
    //   });

    //   displayProducts(filteredProducts);
    //   document.getElementById("productCount").innerHTML =
    //     "Showing " + filteredProducts.length;
    // });

    // ==========================================
    // CATEGORY DROPDOWN CHANGES
    // ==========================================

    // Filter again whenever the dropdown changes
    //   categoryElement.addEventListener("change", () => {
    //     productsDiv.innerHTML = "";

    //     const filteredCategories = data.products.filter((product) => {
    //       if (categoryElement.value != "All") {
    //         return product.category == categoryElement.value;
    //       } else {
    //         return product.price < Number(selectElement.value);
    //       }
    //     });

    //     displayProducts(filteredCategories);
    //   });
    // });

    // ==========================================
    // FILTER PRICES AND CATEGORIES
    // ==========================================

    function filterProducts() {
      const search = document.getElementById("myInput").value.toLowerCase();

      const filteredProducts = data.products.filter((product) => {
        const matchesPrice = selectElement.value === "all" || product.price <= Number(selectElement.value);

        const matchesCategory = categoryElement.value === "All" || product.category === categoryElement.value;

        const matchesSearch = product.title.toLowerCase().includes(search);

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

    // function myFunction() {
    //   // Declare variables
    //   var input, filter, ul, li, a, i, txtValue;
    //   var input;
    //   input = document.getElementById("myInput");
    //   filter = input.value.toUpperCase();
    //   // ul = document.getElementById("myUL");
    //   productCard = document.querySelectorAll(".card h3");

    //   // Loop through all list items, and hide those who don't match the search query
    //   for (i = 0; i < products..length; i++) {
    //     a = li[i].getElementsByTagName("a")[0];
    //     txtValue = a.textContent || a.innerText;
    //     if (txtValue.toUpperCase().indexOf(filter) > -1) {
    //       li[i].style.display = "";
    //     } else {
    //       li[i].style.display = "none";
    //     }
    //   }
    // }

    // function filterProductsBySearch() {
    //   const input = document.getElementById("myInput");
    //   const search = input.value.toLowerCase();

    //   const filterBySearch = data.products.filter((product) => {
    //     return product.title.toLowerCase().includes(search);
    //   });

    //   productsDiv.innerHTML = "";
    //   displayProducts(filterBySearch);
    // }

    // filterProductsBySearch();

    const input = document.getElementById("myInput");

    input.addEventListener("input", filterProducts);

    //   A proper card layout with CSS Grid
    // A "showing X products" count
    // Sort by price (low → high / high → low)
    // Filter by category
    // Possibly a search box
    // Then clean up the UI and make it responsive
  });
