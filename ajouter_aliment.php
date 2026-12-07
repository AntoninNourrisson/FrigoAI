<?php

require_once "connexion.php";

header("Content-Type: application/json; charset=utf-8");

// Récupérer les données
$data = json_decode(file_get_contents("php://input"), true);

$nom = trim($data["nom"] ?? "");
$quantite = (int) ($data["quantite"] ?? 0);
$categorie = $data["categorie"] ?? "Autres";

// Vérifier les données
if ($nom === "" || $quantite <= 0) {
    echo json_encode([
        "success" => false,
        "message" => "Données invalides."
    ]);
    exit;
}

// Vérifier si l'aliment existe déjà
$sql = "SELECT * FROM aliments WHERE nom = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute([$nom]);

$aliment = $stmt->fetch(PDO::FETCH_ASSOC);

if ($aliment) {

    // Augmenter la quantité
    $sql = "UPDATE aliments
            SET quantite = quantite + ?
            WHERE id = ?";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([$quantite, $aliment["id"]]);

} else {

    // Ajouter un nouvel aliment
    $sql = "INSERT INTO aliments (nom, quantite, categorie)
            VALUES (?, ?, ?)";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([$nom, $quantite, $categorie]);
}

// Retourner le résultat
echo json_encode([
    "success" => true,
    "message" => "Aliment ajouté avec succès."
]);

?>