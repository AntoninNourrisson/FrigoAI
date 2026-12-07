<?php

require_once "connexion.php";

header("Content-Type: application/json; charset=utf-8");

// Récupérer les données envoyées par JavaScript
$data = json_decode(file_get_contents("php://input"), true);

$id = (int) ($data["id"] ?? 0);

// Vérifier les données
if ($id <= 0) {
    echo json_encode([
        "success" => false,
        "message" => "Identifiant invalide."
    ]);
    exit;
}

// Supprimer l'aliment
$sql = "DELETE FROM aliments WHERE id = ?";

$stmt = $pdo->prepare($sql);
$stmt->execute([$id]);

// Vérifier la suppression
if ($stmt->rowCount() > 0) {
    echo json_encode([
        "success" => true,
        "message" => "Aliment supprimé avec succès."
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Aliment introuvable."
    ]);
}

?>