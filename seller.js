/* =====================================
   LUMÉ SELLER DASHBOARD
   DATABASE VERSION
===================================== */


/* =====================================
   PRODUCTS
===================================== */

let products = [];

let bst;


/* =====================================
   NODE
===================================== */

class Node {

    constructor(product) {

        this.product = product;

        this.left = null;

        this.right = null;

    }

}


/* =====================================
   BINARY SEARCH TREE
===================================== */

class BinarySearchTree {

    constructor() {

        this.root = null;

    }


    insert(product) {

        const newNode =
            new Node(product);


        if (this.root === null) {

            this.root = newNode;

            return true;

        }


        let current =
            this.root;


        while (true) {

            if (
                product.id ===
                current.product.id
            ) {

                return false;

            }


            if (
                product.id <
                current.product.id
            ) {

                if (
                    current.left === null
                ) {

                    current.left =
                        newNode;

                    return true;

                }


                current =
                    current.left;

            }

            else {

                if (
                    current.right === null
                ) {

                    current.right =
                        newNode;

                    return true;

                }


                current =
                    current.right;

            }

        }

    }


    search(id) {

        let current =
            this.root;

        const path = [];


        while (
            current !== null
        ) {

            path.push(
                current.product.id
            );


            if (
                id ===
                current.product.id
            ) {

                return {

                    product:
                        current.product,

                    path:
                        path

                };

            }


            if (
                id <
                current.product.id
            ) {

                current =
                    current.left;

            }

            else {

                current =
                    current.right;

            }

        }


        return {

            product: null,

            path: path

        };

    }

}


/* =====================================
   LOAD PRODUCTS FROM DATABASE
===================================== */

async function loadProducts() {

    try {

        const response =
            await fetch(
                "products_api.php"
            );


        if (!response.ok) {

            throw new Error(
                "Could not load products."
            );

        }

        const data = await response.json();

        if (!data.success) {
            throw new Error("Could not load products.");
        }

        products = data.products || [];

        buildTree();

        updateDashboard();
    }
 
    catch (error) {

    console.error("REAL ERROR:", error);

    alert("ERROR: " + error.message);

    const container =
        document.getElementById("productGrid");
 
        
        container.innerHTML = `

            <div style="
                padding:30px;
                background:#fff0f3;
                border-radius:20px;
                color:#9e3f60;
                grid-column:1/-1;
            ">

                ❌ Could not connect to the database.

                <br><br>

                Make sure XAMPP Apache and MySQL
                are running.

            </div>

        `;

    }

}


/* =====================================
   BUILD TREE
===================================== */

function buildTree() {

    bst =
        new BinarySearchTree();


    products.forEach(
        function (product) {

            bst.insert(product);

        }
    );

}


/* =====================================
   UPDATE DASHBOARD
===================================== */

function updateDashboard() {

    document.getElementById(
        "totalProducts"
    ).textContent =
        products.length;


    const totalStock =
        products.reduce(
            function (total, product) {

                return total +
                    Number(product.stock);

            },
            0
        );


    document.getElementById(
        "totalStock"
    ).textContent =
        totalStock;


    displayProducts();

}


/* =====================================
   DISPLAY PRODUCTS
===================================== */

function displayProducts() {

    const container =
        document.getElementById(
            "productGrid"
        );


    container.innerHTML = "";


    products.forEach(
        function (product) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "dashboard-product-card";


            card.innerHTML = `

                <div class="dashboard-product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        style="
                            width:100%;
                            height:100%;
                            object-fit:contain;
                            border-radius:18px;
                        "
                    >

                </div>


                <span class="product-id">

                    PRODUCT ID:
                    ${product.id}

                </span>


                <h3>
                    ${product.name}
                </h3>


                <div class="dashboard-price">

                    $${Number(product.price).toFixed(2)}

                </div>


                <p class="dashboard-stock">

                    ${product.stock}
                    units in stock

                </p>


                <button
                    class="find-button"
                    type="button"
                >

                    Find Product

                </button>

            `;


            card
                .querySelector(
                    ".find-button"
                )
                .addEventListener(
                    "click",
                    function () {

                        document.getElementById(
                            "searchInput"
                        ).value =
                            product.id;


                        findProduct(
                            product.id
                        );


                        document.getElementById(
                            "searchForm"
                        ).scrollIntoView({
                            behavior:
                                "smooth"
                        });

                    }
                );


            container.appendChild(
                card
            );

        }
    );

}


/* =====================================
   FIND PRODUCT
===================================== */

function findProduct(id) {

    const result =
        bst.search(id);


    const resultBox =
        document.getElementById(
            "searchResult"
        );


    const stepsBox =
        document.getElementById(
            "searchSteps"
        );


    resultBox.innerHTML = "";


    if (
        result.product !== null
    ) {

        const product =
            result.product;


        const productDiv =
            document.createElement(
                "div"
            );


        productDiv.className =
            "found-product";


        productDiv.innerHTML = `

            <div class="found-emoji">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    style="
                        width:100%;
                        height:100%;
                        object-fit:contain;
                        border-radius:20px;
                    "
                >

            </div>


            <div>

                <h3>
                    ${product.name}
                </h3>


                <p>

                    Product ID:

                    <strong>
                        ${product.id}
                    </strong>

                </p>


                <p>

                    Category:
                    ${product.category}

                </p>


                <p>

                    Price:

                    <strong>
                        $${Number(product.price).toFixed(2)}
                    </strong>

                </p>


                <p>

                    Available Stock:

                    <strong>
                        ${product.stock}
                    </strong>

                </p>


                <button
                    id="sellBtn"
                    class="sell-button"
                >

                    Sell 1

                </button>

            </div>

        `;


        resultBox.appendChild(
            productDiv
        );


        const sellButton =
            document.getElementById(
                "sellBtn"
            );


        sellButton.disabled =
            Number(product.stock) === 0;


        sellButton.addEventListener(
            "click",
            async function () {

                if (
                    Number(product.stock) > 0
                ) {

                    await updateStock(
                        product.id,
                        Number(product.stock) - 1
                    );

                }

            }
        );

    }

    else {

        resultBox.textContent =
            "❌ Product not found. Try another ID.";

    }


    /* SEARCH PATH */

    stepsBox.innerHTML = "";


    if (
        result.path.length > 0
    ) {

        const title =
            document.createElement(
                "strong"
            );


        title.textContent =
            "Search Path:";


        stepsBox.appendChild(
            title
        );


        result.path.forEach(
            function (
                visitedId,
                index
            ) {

                const line =
                    document.createElement(
                        "div"
                    );


                if (
                    visitedId === id
                ) {

                    line.textContent =
                        `Step ${index + 1}: Product ${visitedId} found!`;

                }

                else if (
                    id < visitedId
                ) {

                    line.textContent =
                        `Step ${index + 1}: ${id} < ${visitedId} → Go LEFT`;

                }

                else {

                    line.textContent =
                        `Step ${index + 1}: ${id} > ${visitedId} → Go RIGHT`;

                }


                stepsBox.appendChild(
                    line
                );

            }
        );


        const count =
            document.createElement(
                "p"
            );


        count.textContent =
            `Total comparisons: ${result.path.length}`;


        stepsBox.appendChild(
            count
        );

    }

}


/* =====================================
   UPDATE STOCK
===================================== */

async function updateStock(
    id,
    newStock
) {

    try {

        const response =
            await fetch(
                "update_stock.php",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({
                            id: id,
                            stock: newStock
                        })
                }
            );


        const result =
            await response.json();


        if (!result.success) {

            alert(
                result.message
            );

            return;

        }


        await loadProducts();


        findProduct(id);

    }

    catch (error) {

        console.error(error);

        alert(
            "Could not update stock."
        );

    }

}


/* =====================================
   SEARCH FORM
===================================== */

document.getElementById(
    "searchForm"
).addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const id =
            Number(
                document.getElementById(
                    "searchInput"
                ).value
            );


        if (
            !Number.isSafeInteger(id) ||
            id <= 0
        ) {

            return;

        }


        findProduct(id);

    }
);


/* =====================================
   ADD PRODUCT
===================================== */

document.getElementById(
    "addForm"
).addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        const id =
            Number(
                document.getElementById(
                    "newId"
                ).value
            );


        const name =
            document.getElementById(
                "newName"
            ).value.trim();


        const price =
            Number(
                document.getElementById(
                    "newPrice"
                ).value
            );


        const category =
            document.getElementById(
                "newCategory"
            ).value.trim();


        const stock =
            Number(
                document.getElementById(
                    "newStock"
                ).value
            );


        const message =
            document.getElementById(
                "addMessage"
            );


        if (
            !Number.isSafeInteger(id) ||
            id <= 0 ||
            name === "" ||
            category === "" ||
            !Number.isFinite(price) ||
            price < 0 ||
            !Number.isSafeInteger(stock) ||
            stock < 0
        ) {

            message.textContent =
                "Please enter valid product details.";

            return;

        }


        try {

            const response =
                await fetch(
                    "products_api.php",
                    {

                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify({

                                id: id,

                                name: name,

                                price: price,

                                category: category,

                                stock: stock,

                                image:
                                    "images/velevet lip.jpeg",

                                rating: 4.8,

                                description:
                                    "A beautiful LUMÉ beauty product."

                            })

                    }
                );


            const result =
                await response.json();


            if (!response.ok) {

                message.textContent =
                    "❌ " +
                    result.message;

                return;

            }


            message.textContent =
                "✅ Product added successfully!";


            document.getElementById(
                "addForm"
            ).reset();


            await loadProducts();

        }

        catch (error) {

            console.error(error);

            message.textContent =
                "❌ Could not connect to database.";

        }

    }
);


/* =====================================
   START
===================================== */

loadProducts();