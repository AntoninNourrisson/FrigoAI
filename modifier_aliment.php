<?php

require_once "connexion.php";

header("Content-Type: application/json; charset=utf-8");

// Récupérer les données envoyées par JavaScript
$data = json_decode(file_get_contents("php://input"), true);

$id = (int) ($data["id"] ?? 0);
$changement = (int) ($data["changement"] ?? 0);

// Vérifier les données
if ($id <= 0 || !in_array($changement, [-1, 1])) {
    echo json_encode([
        "success" => false,
        "message" => "Données invalides."
    ]);
    exit;
}

// Récupérer l'aliment
$sql = "SELECT * FROM aliments WHERE id = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute([$id]);

$aliment = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$aliment) {
    echo json_encode([
        "success" => false,
        "message" => "Aliment introuvable."
    ]);
    exit;
}

// Calculer la nouvelle quantité
$quantite = $aliment["quantite"] + $changement;

// Supprimer l'aliment si la quantité atteint zéro
if ($quantite <= 0) {

    $sql = "DELETE FROM aliments WHERE id = ?";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([$id]);

} else {

    // Modifier la quantité
    $sql = "UPDATE aliments SET quantite = ? WHERE id = ?";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([$quantite, $id]);
}

// Retourner le résultat
echo json_encode([
    "success" => true,
    "message" => "Quantité modifiée avec succès."
]);

?>