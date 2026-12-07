<?php

// Informations de connexion
$host = "localhost";
$port = "3306";
$dbname = "frigoai";
$username = "root";
$password = "root";

// Connexion à la base de données
try {
    $pdo = new PDO(
        "mysql:host=$host;port=$port;dbname=$dbname;charset=utf8mb4",
        $username,
        $password
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {
    die("Erreur de connexion : " . $e->getMessage());
}

?>