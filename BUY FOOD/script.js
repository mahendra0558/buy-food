// FOOD DATA

const foods = [

    {
        id: 1,
        name: "Chicken Biryani",
        price: 180,
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500",
        likes: 0
    },

    {
        id: 2,
        name: "Pizza",
        price: 220,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
        likes: 0
    },

    {
        id: 3,
        name: "Burger",
        price: 120,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
        likes: 0
    },

    {
        id: 4,
        name: "French Fries",
        price: 90,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
        likes: 0
    },

    {
        id: 5,
        name: "Dosa",
        price: 70,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500",
        likes: 0
    },

    {
        id: 6,
        name: "Sandwich",
        price: 100,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500",
        likes: 0
    },

    {
        id: 7,
        name: "Pasta",
        price: 150,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500",
        likes: 0
    },

    {
        id: 8,
        name: "Ice Cream",
        price: 80,
        image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500",
        likes: 0
    }

];

let cart = [];

let favorites = [];


// DISPLAY FOOD

function displayFoods(list, containerId) {

    const container = document.getElementById(containerId);

    container.innerHTML = "";

    list.forEach(food => {

        container.innerHTML += `

            <div class="food-card">

                <img src="${food.image}" alt="${food.name}">

                <div class="food-info">

                    <h3>${food.name}</h3>

                    <p class="price">₹${food.price}</p>

                    <p>👍 ${food.likes} Likes</p>

                    <div class="food-actions">

                        <button class="add-btn"
                        onclick="addToCart(${food.id})">

                            Add to Cart

                        </button>

                        <button class="like-btn"
                        onclick="likeFood(${food.id})">

                            👍

                        </button>

                        <button class="fav-btn"
                        onclick="addFavorite(${food.id})">

                            ❤️

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}


// INITIAL DISPLAY

displayFoods(foods, "food-container");


// ADD TO CART

function addToCart(id) {

    const food = foods.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            ...food,

            quantity: 1

        });

    }

    updateCart();

    alert(food.name + " added to cart!");

}


// UPDATE CART

function updateCart() {

    let count = 0;

    let total = 0;

    cart.forEach(item => {

        count += item.quantity;

        total += item.price * item.quantity;

    });

    document.getElementById("cart-count").innerText = count;

    document.getElementById("total-price").innerText = total;

    document.getElementById("checkout-total").innerText = total;

    displayCart();

}


// DISPLAY CART

function displayCart() {

    const container = document.getElementById("cart-items");

    container.innerHTML = "";

    if (cart.length === 0) {

        container.innerHTML = "<p>Your cart is empty!</p>";

        return;

    }

    cart.forEach(item => {

        container.innerHTML += `

            <div class="cart-item">

                <div>

                    <b>${item.name}</b>

                    <p>₹${item.price} × ${item.quantity}</p>

                </div>

                <div>

                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                    <button onclick="removeItem(${item.id})">❌</button>

                </div>

            </div>

        `;

    });

}


// CHANGE QUANTITY

function changeQuantity(id, amount) {

    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(food => food.id !== id);

    }

    updateCart();

}


// REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}


// SHOW CART

function showCart() {

    document.getElementById("cart-modal").style.display = "flex";

    displayCart();

}


// CLOSE CART

function closeCart() {

    document.getElementById("cart-modal").style.display = "none";

}


// LIKE FOOD

function likeFood(id) {

    const food = foods.find(item => item.id === id);

    food.likes++;

    displayFoods(foods, "food-container");

}


// FAVORITES

function addFavorite(id) {

    const food = foods.find(item => item.id === id);

    if (favorites.some(item => item.id === id)) {

        favorites = favorites.filter(item => item.id !== id);

        alert("Removed from favourites!");

    } else {

        favorites.push(food);

        alert("Added to favourites!");

    }

    displayFoods(favorites, "favorites-container");

}


// SEARCH FOOD

function searchFood() {

    const value = document.getElementById("search")
        .value.toLowerCase();

    const result = foods.filter(food =>

        food.name.toLowerCase().includes(value)

    );

    displayFoods(result, "food-container");

}


// CHECKOUT

function openCheckout() {

    if (cart.length === 0) {

        alert("Please add food items first!");

        return;

    }

    document.getElementById("cart-modal").style.display = "none";

    document.getElementById("checkout-modal").style.display = "flex";

    updateCart();

}


function closeCheckout() {

    document.getElementById("checkout-modal").style.display = "none";

}


// PLACE ORDER

function placeOrder() {

    const name = document.getElementById("customer-name").value.trim();

    const phone = document.getElementById("customer-phone").value.trim();

    const address = document.getElementById("address").value.trim();

    const payment = document.getElementById("payment-method").value;

    const total = cart.reduce((sum, item) =>

        sum + item.price * item.quantity, 0

    );

    if (!name || !phone || !address) {

        alert("Please fill all details!");

        return;

    }

    if (!/^[6-9]\d{9}$/.test(phone)) {

        alert("Enter a valid 10-digit mobile number!");

        return;

    }

    if (payment !== "COD") {

        alert("This is a demo website. Real UPI and card payments require a secure payment gateway.");

        return;

    }

    document.getElementById("checkout-modal").style.display = "none";

    document.getElementById("success-modal").style.display = "flex";

    document.getElementById("order-message").innerHTML =

        "Thank you, " + name +

        "! Your demo order has been placed.<br><br>" +

        "Total Amount: ₹" + total +

        "<br>Payment: Cash on Delivery";

    cart = [];

    updateCart();

}


// CLOSE SUCCESS

function closeSuccess() {

    document.getElementById("success-modal").style.display = "none";

}