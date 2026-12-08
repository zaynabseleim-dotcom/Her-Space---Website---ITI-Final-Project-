<?php

session_start();

header("Content-Type: application/json; charset=UTF-8");

require_once "db.php";


/* =====================================
   GET DATA
===================================== */

$data = json_decode(
    file_get_contents("php://input"),
    true
);


$action = $data["action"] ?? "";


/* =====================================
   SIGN UP
===================================== */

if ($action === "signup") {

    $name =
        trim($data["name"] ?? "");

    $email =
        trim($data["email"] ?? "");

    $password =
        $data["password"] ?? "";


    /* CHECK EMPTY */

    if (
        $name === "" ||
        $email === "" ||
        $password === ""
    ) {

        http_response_code(400);

        echo json_encode([
            "success" => false,
            "message" => "Please fill in all fields."
        ]);

        exit;
    }


    /* CHECK EMAIL */

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {

        http_response_code(400);

        echo json_encode([
            "success" => false,
            "message" => "Please enter a valid email."
        ]);

        exit;
    }


    /* CHECK PASSWORD */

    if (strlen($password) < 6) {

        http_response_code(400);

        echo json_encode([
            "success" => false,
            "message" =>
                "Password must be at least 6 characters."
        ]);

        exit;
    }


    /* CHECK EXISTING EMAIL */

    $check =
        $conn->prepare(
            "SELECT id FROM users WHERE email = ?"
        );


    $check->bind_param(
        "s",
        $email
    );


    $check->execute();


    $result =
        $check->get_result();


    if ($result->num_rows > 0) {

        http_response_code(409);

        echo json_encode([
            "success" => false,
            "message" =>
                "This email is already registered."
        ]);

        exit;
    }


    /* HASH PASSWORD */

    $hashedPassword =
        password_hash(
            $password,
            PASSWORD_DEFAULT
        );


    /* INSERT USER */

    $stmt =
        $conn->prepare(
            "INSERT INTO users
            (name, email, password)
            VALUES (?, ?, ?)"
        );


    $stmt->bind_param(
        "sss",
        $name,
        $email,
        $hashedPassword
    );


    if ($stmt->execute()) {

        echo json_encode([
            "success" => true,
            "message" =>
                "Account created successfully."
        ]);

    }

    else {

        http_response_code(500);

        echo json_encode([
            "success" => false,
            "message" =>
                "Could not create account."
        ]);

    }

    exit;
}



/* =====================================
   LOGIN
===================================== */

if ($action === "login") {

    $email =
        trim($data["email"] ?? "");

    $password =
        $data["password"] ?? "";


    /* CHECK EMPTY */

    if (
        $email === "" ||
        $password === ""
    ) {

        http_response_code(400);

        echo json_encode([
            "success" => false,
            "message" =>
                "Please enter your email and password."
        ]);

        exit;
    }


    /* FIND USER */

    $stmt =
        $conn->prepare(
            "SELECT id, name, email, password
             FROM users
             WHERE email = ?"
        );


    $stmt->bind_param(
        "s",
        $email
    );


    $stmt->execute();


    $result =
        $stmt->get_result();


    if ($result->num_rows === 0) {

        http_response_code(401);

        echo json_encode([
            "success" => false,
            "message" =>
                "Email or password is incorrect."
        ]);

        exit;
    }


    $user =
        $result->fetch_assoc();


    /* CHECK PASSWORD */

    if (
        !password_verify(
            $password,
            $user["password"]
        )
    ) {

        http_response_code(401);

        echo json_encode([
            "success" => false,
            "message" =>
                "Email or password is incorrect."
        ]);

        exit;
    }


    /* SAVE LOGIN SESSION */

    $_SESSION["user_id"] =
        $user["id"];

    $_SESSION["user_name"] =
        $user["name"];

    $_SESSION["user_email"] =
        $user["email"];


    echo json_encode([

        "success" => true,

        "message" =>
            "Welcome back to LUMÉ!",

        "user" => [

            "id" =>
                $user["id"],

            "name" =>
                $user["name"],

            "email" =>
                $user["email"]

        ]

    ]);

    exit;
}



/* =====================================
   INVALID ACTION
===================================== */

http_response_code(400);

echo json_encode([

    "success" => false,

    "message" =>
        "Invalid request."

]);

?>