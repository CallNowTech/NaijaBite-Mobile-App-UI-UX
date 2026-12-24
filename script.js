
document.addEventListener("DOMContentLoaded", function () {
  const foodCards = document.querySelectorAll(".food-card");
  const categoryButtons = document.querySelectorAll(".category");
  const searchInput = document.querySelector("#search-input");

  const cartCount = document.querySelector("#cart-count");
  const openCartButton = document.querySelector("#open-cart");
  const cartOverlay = document.querySelector("#cart-overlay");
  const closeCartButton = document.querySelector("#close-cart");
  const cartItemsContainer = document.querySelector("#cart-items");
  const cartTotal = document.querySelector("#cart-total");
  const checkoutButton = document.querySelector("#checkout");

  let cart = [];
  let selectedCategory = "All";

  function formatPrice(amount) {
    return "₦" + amount.toLocaleString("en-NG");
  }

  // SEARCH AND CATEGORY FILTERING
  function filterMeals() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    foodCards.forEach(function (card) {
      const matchesSearch =
        card.dataset.name.toLowerCase().includes(searchTerm);

      const matchesCategory =
        selectedCategory === "All" ||
        card.dataset.category === selectedCategory;

      card.style.display =
        matchesSearch && matchesCategory ? "" : "none";
    });
  }

  searchInput.addEventListener("input", filterMeals);

  categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const categoryName = button.textContent.trim();

      selectedCategory =
        selectedCategory === categoryName ? "All" : categoryName;

      categoryButtons.forEach(function (item) {
        item.style.outline = "none";
        item.style.background = "white";
      });

      if (selectedCategory !== "All") {
        button.style.outline = "2px solid #ec702c";
        button.style.background = "#fff5ef";
      }

      filterMeals();
    });
  });

  // ADD TO CART WITH VISUAL CONFIRMATION
  document.querySelectorAll(".add-cart").forEach(function (button) {
    button.addEventListener("click", function () {
      const card = button.closest(".food-card");
      const name = card.dataset.name;
      const price = Number(card.dataset.price);

      const existingItem = cart.find(function (item) {
        return item.name === name;
      });

      if (existingItem) {
        existingItem.quantity++;
      } else {
        cart.push({
          name: name,
          price: price,
          quantity: 1
        });
      }

      updateCart();

      const originalText = button.dataset.originalText || "Add to Cart";
      button.dataset.originalText = originalText;

      button.textContent = "Added ✓";
      button.style.background = "#218838";

      clearTimeout(button.feedbackTimer);

      button.feedbackTimer = setTimeout(function () {
        button.textContent = originalText;
        button.style.background = "";
      }, 1500);
    });
  });

  // UPDATE CART
  function updateCart() {
    cartItemsContainer.innerHTML = "";

    let total = 0;
    let itemCount = 0;

    cart.forEach(function (item, index) {
      const itemTotal = item.price * item.quantity;

      total += itemTotal;
      itemCount += item.quantity;

      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";

      const itemInfo = document.createElement("div");
      itemInfo.className = "cart-item-info";

      const itemName = document.createElement("strong");
      itemName.textContent = item.name;

      const itemQuantity = document.createElement("p");
      itemQuantity.textContent =
        formatPrice(item.price) + " × " + item.quantity;

      const itemPrice = document.createElement("p");
      itemPrice.textContent = formatPrice(itemTotal);

      itemInfo.append(itemName, itemQuantity, itemPrice);

      const removeButton = document.createElement("button");
      removeButton.className = "remove-cart-item";
      removeButton.type = "button";
      removeButton.textContent = "Remove";
      removeButton.dataset.index = index;

      cartItem.append(itemInfo, removeButton);
      cartItemsContainer.appendChild(cartItem);
    });

    if (cart.length === 0) {
      cartItemsContainer.textContent = "Your cart is empty.";
    }

    cartCount.textContent = itemCount;
    cartTotal.textContent = formatPrice(total);
    checkoutButton.disabled = cart.length === 0;
  }

  // REMOVE ITEMS
  cartItemsContainer.addEventListener("click", function (event) {
    const removeButton = event.target.closest(".remove-cart-item");

    if (!removeButton) return;

    const index = Number(removeButton.dataset.index);

    if (index >= 0 && index < cart.length) {
      cart.splice(index, 1);
      updateCart();
    }
  });

  // OPEN CART
  openCartButton.addEventListener("click", function () {
    cartOverlay.style.display = "flex";
  });

  // CLOSE CART
  closeCartButton.addEventListener("click", function () {
    cartOverlay.style.display = "none";
  });

  cartOverlay.addEventListener("click", function (event) {
    if (event.target === cartOverlay) {
      cartOverlay.style.display = "none";
    }
  });

  // DEMO CHECKOUT
  checkoutButton.addEventListener("click", function () {
    if (cart.length === 0) return;

    alert(
      "Thank you for trying NaijaBite! This is a portfolio demo. No real payment or order has been made."
    );
  });

  updateCart();
});
