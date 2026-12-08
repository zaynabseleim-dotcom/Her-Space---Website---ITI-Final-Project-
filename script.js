/* =====================================
   LUMÉ - PRODUCTS
===================================== */

let products = [];

function addProduct(name, price, category, emoji, rating) {

    products.push({
        name: name,
        price: price,
        category: category,
        emoji: emoji,
        rating: rating
    });
}


/* =====================================
   PRODUCTS DATA
===================================== */

addProduct(
    "Velvet Lip",
    18,
    "Lips",
    "💄",
    4.8
);

addProduct(
    "Rose Blush",
    22,
    "Cheeks",
    "🌸",
    4.9
);

addProduct(
    "Glow Drops",
    26,
    "Glow",
    "✨",
    4.7
);

addProduct(
    "Soft Mascara",
    20,
    "Eyes",
    "👁️",
    4.8
);

addProduct(
    "Silk Foundation",
    30,
    "Face",
    "🧴",
    4.6
);

addProduct(
    "Nude Lip Gloss",
    16,
    "Lips",
    "💋",
    4.7
);

addProduct(
    "Peach Blush",
    21,
    "Cheeks",
    "🍑",
    4.8
);

addProduct(
    "Golden Highlighter",
    24,
    "Glow",
    "✨",
    4.9
);

addProduct(
    "Volume Mascara",
    23,
    "Eyes",
    "👁️",
    4.7
);

addProduct(
    "Skin Tint",
    28,
    "Face",
    "🌷",
    4.8
);


/* =====================================
   FILTER
===================================== */

let selectedCategory = "All";

document.querySelectorAll(".filter-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        let activeButton =
            document.querySelector(".filter-btn.active");

        if (activeButton) {
            activeButton.classList.remove("active");
        }

        button.classList.add("active");

        selectedCategory =
            button.dataset.category;

        displayProducts();

    });

});


/* =====================================
   DISPLAY PRODUCTS
===================================== */

function displayProducts() {

    let container =
        document.getElementById("productsContainer");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    let searchInput =
        document.getElementById("searchInput");

    let searchText =
        searchInput
            ? searchInput.value.toLowerCase()
            : "";

    let count = 0;


    products.forEach(function (product) {

        let matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        let matchesSearch =
            product.name
                .toLowerCase()
                .includes(searchText);


        if (
            matchesCategory &&
            matchesSearch
        ) {

            let card =
                document.createElement("div");

            card.className = "flip-card";


            card.innerHTML = `

                <div class="flip-card-inner">

                    <div class="flip-card-front">

                        <div class="product-image">
                            ${product.emoji}
                        </div>

                        <h3>
                            ${product.name}
                        </h3>

                        <p>
                            $${product.price}
                        </p>

                        <button
                            class="shop-bag-button"
                            onclick="addProductToCart('${product.name}', ${product.price})">

                            🛍️ ADD TO BAG

                        </button>

                    </div>


                    <div class="flip-card-back">

                        <h3>
                            ${product.name}
                        </h3>

                        <div class="rating">
                            ⭐ ${product.rating}
                        </div>

                        <p>
                            Beautiful
                            ${product.category}
                            product from LUMÉ.
                        </p>

                        <a
                            href="product.html?product=${getProductKey(product.name)}">

                            VIEW PRODUCT →

                        </a>

                    </div>

                </div>

            `;


            container.appendChild(card);

            count++;

        }

    });


    let productCount =
        document.getElementById("productCount");

    if (productCount) {

        productCount.textContent =
            count;

    }

}


/* =====================================
   PRODUCT KEY
===================================== */

function getProductKey(name) {

    if (name === "Velvet Lip") {
        return "velvet";
    }

    if (name === "Rose Blush") {
        return "blush";
    }

    if (name === "Glow Drops") {
        return "glow";
    }

    if (name === "Soft Mascara") {
        return "softmascara";
    }

    if (name === "Silk Foundation") {
        return "foundation";
    }

    if (name === "Nude Lip Gloss") {
        return "lipgloss";
    }

    if (name === "Peach Blush") {
        return "peachblush";
    }

    if (name === "Golden Highlighter") {
        return "highlighter";
    }

    if (name === "Volume Mascara") {
        return "volumemascara";
    }

    if (name === "Skin Tint") {
        return "skintint";
    }

    return "";
}


/* =====================================
   SEARCH
===================================== */

let searchInput =
    document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener(
        "input",
        function () {

            displayProducts();

        }
    );

}


/* =====================================
   CART
===================================== */

let cartHead = null;


/* =====================================
   ADD TO CART
===================================== */

function addProductToCart(name, price) {

    let current = cartHead;


    // Check if product already exists

    while (current !== null) {

        if (current.name === name) {

            current.quantity++;

            saveCart();
            displayCart();

            alert(
                name +
                " added to your bag! 🛍️"
            );

            return;
        }

        current = current.next;

    }


    // Create new product

    let newItem = {

        name: name,

        price: price,

        quantity: 1,

        next: null

    };


    if (cartHead === null) {

        cartHead = newItem;

    }

    else {

        let last = cartHead;

        while (last.next !== null) {

            last = last.next;

        }

        last.next = newItem;

    }


    saveCart();

    displayCart();


    alert(
        name +
        " added to your bag! 🛍️"
    );

}


/* =====================================
   SAVE CART
===================================== */

function saveCart() {

    let cartArray = [];

    let current = cartHead;


    while (current !== null) {

        cartArray.push({

            name: current.name,

            price: current.price,

            quantity: current.quantity

        });


        current = current.next;

    }


    localStorage.setItem(
        "lumeCart",
        JSON.stringify(cartArray)
    );

}


/* =====================================
   LOAD CART
===================================== */

function loadCart() {

    let savedCart =
        localStorage.getItem("lumeCart");


    if (!savedCart) {

        return;

    }


    let cartArray =
        JSON.parse(savedCart);


    cartHead = null;


    cartArray.forEach(function (item) {

        let newItem = {

            name: item.name,

            price: item.price,

            quantity: item.quantity,

            next: null

        };


        if (cartHead === null) {

            cartHead = newItem;

        }

        else {

            let last = cartHead;


            while (last.next !== null) {

                last = last.next;

            }


            last.next = newItem;

        }

    });

}


/* =====================================
   DISPLAY CART
===================================== */

function displayCart() {

    let container =
        document.getElementById("cartItems");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    let current = cartHead;

    let subtotal = 0;


    if (current === null) {

        container.innerHTML = `

            <div class="cart-item">

                Your cart is empty 🛍️

            </div>

        `;

    }


    while (current !== null) {

        subtotal +=
            current.price *
            current.quantity;


        /* Find the product image */

        let productImage =
            "images/velvet lip.jpeg";


        for (
            let key in productDetails
        ) {

            if (
                productDetails[key].name ===
                current.name
            ) {

                productImage =
                    productDetails[key].image;

                break;

            }

        }


        let item =
            document.createElement("div");


        item.className =
            "cart-item";


        item.innerHTML = `

            <div class="cart-item-info">

                <div class="cart-item-emoji">

                    <img
                        src="${productImage}"
                        alt="${current.name}"
                        style="
                            width:100%;
                            height:100%;
                            object-fit:contain;
                            border-radius:15px;
                        "
                    >

                </div>


                <div>

                    <h3>
                        ${current.name}
                    </h3>

                    <p>
                        $${current.price}
                    </p>

                    <p>
                        Quantity:
                        ${current.quantity}
                    </p>

                </div>

            </div>


            <button
                class="remove-button"
                onclick="removeFromCart('${current.name}')">

                Remove

            </button>

        `;


        container.appendChild(item);


        current =
            current.next;

    }


    let subtotalElement =
        document.getElementById("subtotal");


    let totalElement =
        document.getElementById("total");


    if (subtotalElement) {

        subtotalElement.textContent =
            "$" + subtotal;

    }


    if (totalElement) {

        totalElement.textContent =
            "$" + (subtotal + 5);

    }

}

/* =====================================
   REMOVE FROM CART
===================================== */

function removeFromCart(name) {

    if (cartHead === null) {

        return;

    }


    if (cartHead.name === name) {

        cartHead =
            cartHead.next;

    }

    else {

        let current =
            cartHead;


        while (
            current.next !== null &&
            current.next.name !== name
        ) {

            current =
                current.next;

        }


        if (current.next !== null) {

            current.next =
                current.next.next;

        }

    }


    saveCart();

    displayCart();

}


/* =====================================
   PRODUCT QUANTITY
===================================== */

function changeQuantity(amount) {

    let quantityElement =
        document.getElementById(
            "productQuantity"
        );


    if (!quantityElement) {

        return;

    }


    let quantity =
        parseInt(
            quantityElement.textContent
        );


    quantity += amount;


    if (quantity < 1) {

        quantity = 1;

    }


    quantityElement.textContent =
        quantity;

}


/* =====================================
   PRODUCT DATA
===================================== */

const productDetails = {

    velvet: {

        name: "Velvet Lip",

        category: "LIPS",

        price: 18,

        image: "images/velevet lip.jpeg",

        rating: "4.8",

        reviews: "120 reviews",

        description:
            "A soft creamy lipstick with a comfortable finish."

    },


    blush: {

        name: "Rose Blush",

        category: "CHEEKS",

        price: 22,

        image: "images/peach Blush.jpeg",

        rating: "4.9",

        reviews: "200 reviews",

        description:
            "A natural blush for a fresh everyday look."

    },


    foundation: {

        name: "Soft Foundation",

        category: "FACE",

        price: 28,

        image: "images/foundition.jpeg",

        rating: "4.7",

        reviews: "95 reviews",

        description:
            "Smooth lightweight coverage for an even natural finish."

    },


    glow: {

        name: "Glow Drops",

        category: "GLOW",

        price: 26,

        image: "images/glow droups 2.jpeg",

        rating: "4.7",

        reviews: "150 reviews",

        description:
            "Lightweight drops for a radiant natural glow."

    },


    highlighter: {

        name: "Soft Highlighter",

        category: "GLOW",

        price: 24,

        image: "images/hilighter.jpeg",

        rating: "4.8",

        reviews: "110 reviews",

        description:
            "A soft illuminating highlighter for a beautiful glow."

    },


    lipgloss: {

        name: "Crystal Lip Gloss",

        category: "LIPS",

        price: 16,

        image: "images/lip gloss 2.jpeg",

        rating: "4.6",

        reviews: "90 reviews",

        description:
            "A glossy lightweight formula for juicy looking lips."

    },


    peachblush: {

        name: "Peach Blush",

        category: "CHEEKS",

        price: 20,

        image: "images/Blush.jpeg",

        rating: "4.8",

        reviews: "130 reviews",

        description:
            "A soft peach shade for a warm natural look."

    },


    softmascara: {

        name: "Soft Mascara",

        category: "EYES",

        price: 19,

        image: "images/s mascara.jpeg",

        rating: "4.7",

        reviews: "100 reviews",

        description:
            "Defines and lifts your lashes with a soft everyday finish."

    },


    skintint: {

        name: "Daily Skin Tint",

        category: "FACE",

        price: 25,

        image: "images/skin tint.jpeg",

        rating: "4.8",

        reviews: "140 reviews",

        description:
            "Lightweight skin tint for an effortless everyday look."

    },


    volumemascara: {

        name: "Volume Mascara",

        category: "EYES",

        price: 21,

        image: "images/v mascara.jpeg",

        rating: "4.9",

        reviews: "160 reviews",

        description:
            "Buildable volume for fuller looking lashes."

    }

};


/* =====================================
   PRODUCT DETAILS PAGE
===================================== */

const urlParams =
    new URLSearchParams(
        window.location.search
    );


const productKey =
    urlParams.get("product");


if (
    productKey &&
    productDetails[productKey]
) {

    const product =
        productDetails[productKey];


    let productImage =
        document.getElementById(
            "productImage"
        );


    let productName =
        document.getElementById(
            "productName"
        );


    let productCategory =
        document.getElementById(
            "productCategory"
        );


    let productPrice =
        document.getElementById(
            "productPrice"
        );


    let productRating =
        document.getElementById(
            "productRating"
        );


    let productDescription =
        document.getElementById(
            "productDescription"
        );


    if (productImage) {

        productImage.src =
            product.image;

        productImage.alt =
            product.name;

    }


    if (productName) {

        productName.textContent =
            product.name;

    }


    if (productCategory) {

        productCategory.textContent =
            product.category;

    }


    if (productPrice) {

        productPrice.textContent =
            "$" + product.price;

    }


    if (productRating) {

        productRating.textContent =
            product.rating;

    }


    if (productDescription) {

        productDescription.textContent =
            product.description;

    }


    document.title =
        "LUMÉ | " + product.name;


    let bagButton =
        document.getElementById(
            "productBagButton"
        );


    if (bagButton) {

        bagButton.onclick =
            function () {

                addProductToCartWithQuantity(
                    product.name,
                    product.price
                );

            };

    }

}


/* =====================================
   ADD PRODUCT FROM DETAILS PAGE
===================================== */

function addProductToCartWithQuantity(
    name,
    price
) {

    let quantityElement =
        document.getElementById(
            "productQuantity"
        );


    let quantity =
        quantityElement
            ? parseInt(
                quantityElement.textContent
            )
            : 1;


    if (quantity < 1) {

        quantity = 1;

    }


    let current = cartHead;


    // If product already exists

    while (current !== null) {

        if (current.name === name) {

            current.quantity +=
                quantity;


            saveCart();

            displayCart();


            alert(
                name +
                " added to your bag! 🛍️"
            );


            if (quantityElement) {

                quantityElement.textContent =
                    "1";

            }


            return;

        }


        current =
            current.next;

    }


    // New product

    let newItem = {

        name: name,

        price: price,

        quantity: quantity,

        next: null

    };


    if (cartHead === null) {

        cartHead =
            newItem;

    }

    else {

        let last =
            cartHead;


        while (
            last.next !== null
        ) {

            last =
                last.next;

        }


        last.next =
            newItem;

    }


    saveCart();

    displayCart();


    alert(
        name +
        " added to your bag! 🛍️"
    );


    if (quantityElement) {

        quantityElement.textContent =
            "1";

    }

}


/* =====================================
   LOGIN
===================================== */
/* =====================================
   LOGIN
===================================== */

async function loginUser(event) {

    event.preventDefault();


    const email =
        document.getElementById(
            "loginEmail"
        ).value.trim();


    const password =
        document.getElementById(
            "loginPassword"
        ).value;


    try {

        const response =
            await fetch(
                "auth_api.php",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify({

                            action: "login",

                            email: email,

                            password: password

                        })

                }
            );


        const data =
            await response.json();


        if (!data.success) {

            alert(
                "❌ " +
                data.message
            );

            return;

        }


        /* SAVE USER */

        localStorage.setItem(
            "lumeUser",
            JSON.stringify(
                data.user
            )
        );


        alert(
            "Welcome back to LUMÉ, " +
            data.user.name +
            "! 💗"
        );


        window.location.href =
            "index.html";

    }

    catch (error) {

        console.error(error);

        alert(
            "❌ Could not connect to the server."
        );

    }

}



/* =====================================
   SIGN UP
===================================== */

async function signupUser(event) {

    event.preventDefault();


    const name =
        document.getElementById(
            "signupName"
        ).value.trim();


    const email =
        document.getElementById(
            "signupEmail"
        ).value.trim();


    const password =
        document.getElementById(
            "signupPassword"
        ).value;


    try {

        const response =
            await fetch(
                "auth_api.php",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify({

                            action: "signup",

                            name: name,

                            email: email,

                            password: password

                        })

                }
            );


        const data =
            await response.json();


        if (!data.success) {

            alert(
                "❌ " +
                data.message
            );

            return;

        }


        alert(
            "Your LUMÉ account has been created! ✨"
        );


        window.location.href =
            "login.html";

    }

    catch (error) {

        console.error(error);

        alert(
            "❌ Could not connect to the server."
        );

    }

}

/* =====================================
   CHECKOUT
===================================== */

function checkout() {

    if (cartHead === null) {

        alert(
            "Your cart is empty!"
        );

        return;

    }


    alert(
        "Thank you for shopping with LUMÉ! 💗"
    );

}


/* =====================================
   START
===================================== */

loadCart();

displayProducts();

displayCart();