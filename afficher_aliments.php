<?php

require_once "connexion.php";

header("Content-Type: application/json; charset=utf-8");

// Récupérer tous les aliments
$sql = "SELECT * FROM aliments ORDER BY id";

$stmt = $pdo->query($sql);

// Convertir les résultats en tableau
$aliments = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Retourner les données au format JSON
echo json_encode($aliments, JSON_UNESCAPED_UNICODE);

?>