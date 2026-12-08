<?php

header("Content-Type: application/json; charset=UTF-8");

require_once "db.php";


/* =========================================
   GET PRODUCTS
========================================= */

if ($_SERVER["REQUEST_METHOD"] === "GET") {

    $sql = "SELECT * FROM products ORDER BY id ASC";

    $result = $conn->query($sql);

    $products = [];

    if ($result) {

        while ($row = $result->fetch_assoc()) {

            $row["id"] = (int)$row["id"];
            $row["price"] = (float)$row["price"];
            $row["stock"] = (int)$row["stock"];
            $row["rating"] = (float)$row["rating"];

            $products[] = $row;
        }

    }

    echo json_encode(
        $products,
        JSON_UNESCAPED_UNICODE
    );

    exit;
}



/* =========================================
   ADD PRODUCT
========================================= */

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $data = json_decode(
        file_get_contents("php://input"),
        true
    );


    $id = isset($data["id"])
        ? (int)$data["id"]
        : 0;

    $name = isset($data["name"])
        ? trim($data["name"])
        : "";

    $price = isset($data["price"])
        ? (float)$data["price"]
        : 0;

    $category = isset($data["category"])
        ? trim($data["category"])
        : "";

    $stock = isset($data["stock"])
        ? (int)$data["stock"]
        : 0;

    $image = isset($data["image"])
        ? trim($data["image"])
        : "images/velevet lip.jpeg";

    $rating = isset($data["rating"])
        ? (float)$data["rating"]
        : 4.8;

    $description = isset($data["description"])
        ? trim($data["description"])
        : "A beautiful LUMÉ beauty product.";


    if (
        $id <= 0 ||
        $name === "" ||
        $price < 0 ||
        $category === "" ||
        $stock < 0
    ) {

        http_response_code(400);

        echo json_encode([
            "success" => false,
            "message" => "Invalid product data."
        ]);

        exit;
    }


    $check = $conn->prepare(
        "SELECT id FROM products WHERE id = ?"
    );

    $check->bind_param(
        "i",
        $id
    );

    $check->execute();

    $checkResult = $check->get_result();


    if ($checkResult->num_rows > 0) {

        http_response_code(409);

        echo json_encode([
            "success" => false,
            "message" => "This Product ID already exists."
        ]);

        exit;
    }


    $stmt = $conn->prepare(
        "INSERT INTO products
        (id, name, price, category, stock, image, rating, description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    );


    $stmt->bind_param(
        "isdsi sds",
        $id,
        $name,
        $price,
        $category,
        $stock,
        $image,
        $rating,
        $description
    );


    /*
       The bind_param type string above must not contain spaces.
       We therefore use the correct version below.
    */

    $stmt->close();


    $stmt = $conn->prepare(
        "INSERT INTO products
        (id, name, price, category, stock, image, rating, description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    );

    $stmt->bind_param(
        "isdsi sds",
        $id,
        $name,
        $price,
        $category,
        $stock,
        $image,
        $rating,
        $description
    );


    /*
       Correct binding:
       i = id
       s = name
       d = price
       s = category
       i = stock
       s = image
       d = rating
       s = description
    */

    $stmt->close();

    $stmt = $conn->prepare(
        "INSERT INTO products
        (id, name, price, category, stock, image, rating, description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    );

    $types = "isdsisds";

    $stmt->bind_param(
        $types,
        $id,
        $name,
        $price,
        $category,
        $stock,
        $image,
        $rating,
        $description
    );


    if ($stmt->execute()) {

        echo json_encode([
            "success" => true,
            "message" => "Product added successfully."
        ]);

    } else {

        http_response_code(500);

        echo json_encode([
            "success" => false,
            "message" => "Could not add product."
        ]);

    }

    exit;
}



http_response_code(405);

echo json_encode([
    "success" => false,
    "message" => "Method not allowed."
]);

?>