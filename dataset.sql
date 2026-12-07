-- Création de la base de données
CREATE DATABASE IF NOT EXISTS frigoai
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE frigoai;

-- Création de la table des aliments
CREATE TABLE IF NOT EXISTS aliments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL UNIQUE,
    quantite INT NOT NULL DEFAULT 1,
    categorie VARCHAR(100) NOT NULL DEFAULT 'Autres'
);