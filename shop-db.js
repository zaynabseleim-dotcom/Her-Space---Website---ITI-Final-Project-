/* =====================================
   LUMÉ SHOP
   DATABASE PRODUCTS
===================================== */

let databaseProducts = [];


/* =====================================
   LOAD PRODUCTS
===================================== */

async function loadShopProducts() {

    const container =
        document.getElementById("databaseProducts");


    if (!container) {
        return;
    }


    try {

        const response =
            await fetch("products_api.php");


        if (!response.ok) {

            throw new Error(
                "Could not load products."
            );

        }


        const data =
            await response.json();


        /* ===============================
           DATABASE API DATA
        =============================== */

        if (!data.success) {

            throw new Error(
                data.message ||
                "Could not load products."
            );

        }


        databaseProducts =
            data.products || [];


        displayShopProducts();

    }

    catch (error) {

        console.error(error);


        container.innerHTML = `

            <p style="
                grid-column:1/-1;
                text-align:center;
                padding:50px;
                color:#9e3f60;
            ">

                ❌ Could not connect to database.

                <br>

                Please make sure XAMPP
                Apache and MySQL are running.

            </p>

        `;

    }

}



/* =====================================
   DISPLAY PRODUCTS
===================================== */

function displayShopProducts() {

    const container =
        document.getElementById(
            "databaseProducts"
        );


    container.innerHTML = "";


    databaseProducts.forEach(
        function(product) {


            /* =========================
               CREATE CARD
            ========================= */

            const card =
                document.createElement("div");


            card.className =
                "shop-card";


            card.innerHTML = `

                <div class="shop-card-inner">


                    <!-- =================
                         FRONT
                    ================= -->

                    <div class="shop-card-front">


                        <div class="shop-image">

                            <img
                                src="${product.image}"
                                alt="${product.name}"
                            >

                        </div>


                        <div class="shop-info">


                            <h2>
                                ${product.name}
                            </h2>


                            <p class="shop-category">
                                ${product.category}
                            </p>


                            <p class="shop-price">
                                $${Number(product.price).toFixed(2)}
                            </p>


                            <button
                                class="shop-bag-button"
                                type="button"
                            >

                                🛍️ ADD TO BAG

                            </button>


                            <!-- FLIP BUTTON -->

                            <button
                                class="view-product-button"
                                type="button"
                            >

                                VIEW PRODUCT →

                            </button>


                        </div>

                    </div>



                    <!-- =================
                         BACK
                    ================= -->

                    <div class="shop-card-back">


                        <button
                            class="back-button"
                            type="button"
                        >

                            ← BACK

                        </button>


                        <h2>
                            ${product.name}
                        </h2>


                        <div class="back-rating">

                            ★ ${product.rating}

                        </div>


                        <p>
                            ${product.description}
                        </p>


                        <p class="back-category">

                            Category:
                            ${product.category}

                        </p>


                        <p class="back-stock">

                            Stock:
                            ${product.stock}

                        </p>


                        <button
                            class="real-view-product-button"
                            type="button"
                        >

                            VIEW PRODUCT

                        </button>


                    </div>


                </div>

            `;



            /* =========================
               ADD TO BAG
            ========================= */

            const bagButton =
                card.querySelector(
                    ".shop-bag-button"
                );


            bagButton.addEventListener(
                "click",
                function() {

                    addProductToCartWithQuantity(
                        product.name,
                        Number(product.price)
                    );

                }
            );



            /* =========================
               VIEW PRODUCT → FLIP
            ========================= */

            const viewButton =
                card.querySelector(
                    ".view-product-button"
                );


            viewButton.addEventListener(
                "click",
                function() {

                    card.classList.add(
                        "flipped"
                    );

                }
            );



            /* =========================
               BACK BUTTON
            ========================= */

            const backButton =
                card.querySelector(
                    ".back-button"
                );


            backButton.addEventListener(
                "click",
                function() {

                    card.classList.remove(
                        "flipped"
                    );

                }
            );



            /* =========================
               REAL PRODUCT PAGE
            ========================= */

            const realViewButton =
                card.querySelector(
                    ".real-view-product-button"
                );


            realViewButton.addEventListener(
                "click",
                function() {

                    window.location.href =
                        "product.html?product=" +
                        product.id;

                }
            );



            /* =========================
               ADD CARD
            ========================= */

            container.appendChild(
                card
            );

        }
    );

}



/* =====================================
   START
===================================== */

loadShopProducts();