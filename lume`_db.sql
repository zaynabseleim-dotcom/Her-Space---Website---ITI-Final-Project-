CREATE DATABASE IF NOT EXISTS lume_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE lume_db;


CREATE TABLE IF NOT EXISTS products (

    id INT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    price DECIMAL(10,2) NOT NULL,

    category VARCHAR(50) NOT NULL,

    stock INT NOT NULL DEFAULT 0,

    image VARCHAR(255) NOT NULL,

    rating DECIMAL(3,1) DEFAULT 4.8,

    description TEXT

);


INSERT INTO products
(id, name, price, category, stock, image, rating, description)
VALUES

(
101,
'Velvet Lip',
18,
'Lips',
20,
'images/velevet lip.jpeg',
4.8,
'A soft creamy lipstick with a comfortable finish.'
),

(
102,
'Rose Blush',
22,
'Cheeks',
15,
'images/Blush.jpeg',
4.9,
'A beautiful blush for a soft natural look.'
),

(
103,
'Glow Drops',
26,
'Glow',
18,
'images/glow droups 2.jpeg',
4.7,
'Lightweight glow drops for a luminous finish.'
),

(
104,
'Soft Mascara',
20,
'Eyes',
15,
'images/s mascara.jpeg',
4.8,
'Defines and lifts your lashes with a soft finish.'
),

(
105,
'Silk Foundation',
30,
'Face',
12,
'images/foundition.jpeg',
4.6,
'Smooth foundation for an even natural complexion.'
),

(
106,
'Nude Lip Gloss',
16,
'Lips',
22,
'images/lip gloss 2.jpeg',
4.7,
'A glossy lightweight formula for juicy looking lips.'
),

(
107,
'Peach Blush',
21,
'Cheeks',
17,
'images/peach Blush.jpeg',
4.8,
'A soft peach shade for a warm natural look.'
),

(
108,
'Golden Highlighter',
24,
'Glow',
14,
'images/hilighter.jpeg',
4.9,
'A soft illuminating highlighter for a beautiful glow.'
),

(
109,
'Volume Mascara',
23,
'Eyes',
13,
'images/v mascara.jpeg',
4.7,
'Buildable volume for fuller looking lashes.'
),

(
110,
'Skin Tint',
28,
'Face',
23,
'images/skin tint.jpeg',
4.8,
'Lightweight skin tint for an effortless everyday look.'
);