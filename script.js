// Liste des aliments
let aliments = [];

// Changer de page
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    chargerAliments();
}

// Récupérer les aliments depuis MySQL
async function chargerAliments() {
    try {
        let response = await fetch("afficher_aliments.php");

        if (!response.ok) {
            throw new Error("Erreur de chargement.");
        }

        aliments = await response.json();

        afficherAliments();

    } catch (error) {
        console.error(error);
        alert("Impossible de charger les aliments.");
    }
}

// Envoyer des données vers PHP
async function envoyerDonnees(url, data) {
    let response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Erreur du serveur.");
    }

    let resultat = await response.json();

    if (!resultat.success) {
        throw new Error(resultat.message);
    }

    return resultat;
}

// Classification automatique des aliments
function classifier(nom) {
    nom = nom.toLowerCase().trim();

    const categories = {
        "Fruits": ["pomme", "banane", "orange", "fraise",
                   "citron", "raisin", "poire", "kiwi"],

        "Légumes": ["tomate", "carotte", "salade", "brocoli",
                    "courgette", "oignon", "concombre"],

        "Viandes": ["poulet", "boeuf", "bœuf", "porc",
                    "jambon", "steak"],

        "Poissons": ["saumon", "thon", "cabillaud", "sardine"],

        "Produits laitiers": ["lait", "fromage", "yaourt",
                             "beurre", "crème"],

        "Œufs": ["œuf", "oeuf", "œufs", "oeufs"],

        "Féculents": ["riz", "pâtes", "pain",
                      "pomme de terre", "pommes de terre"],

        "Boissons": ["eau", "jus", "soda", "coca"]
    };

    for (let categorie in categories) {
        if (categories[categorie].includes(nom)) {
            return categorie;
        }
    }

    return "Autres";
}

// Ajouter un aliment
document.getElementById("form-aliment").addEventListener(
    "submit", async function(event) {

        event.preventDefault();

        let nom = document.getElementById("nom").value.trim();
        let quantite = Number(
            document.getElementById("quantite").value
        );

        if (nom === "" || quantite <= 0 ||
            !Number.isInteger(quantite)) {
            return;
        }

        let categorie = classifier(nom);

        try {
            await envoyerDonnees("ajouter_aliment.php", {
                nom: nom,
                quantite: quantite,
                categorie: categorie
            });

            document.getElementById("form-aliment").reset();

            await chargerAliments();

        } catch (error) {
            alert(error.message);
        }
    }
);

// Afficher les aliments
function afficherAliments() {
    let liste = document.getElementById("liste-aliments");
    let gestion = document.getElementById("gestion-aliments");

    liste.innerHTML = "";
    gestion.innerHTML = "";

    aliments.forEach(aliment => {

        // Tableau du réfrigérateur
        let ligne = document.createElement("tr");

        [aliment.nom, aliment.quantite, aliment.categorie]
            .forEach(valeur => {

                let cellule = document.createElement("td");
                cellule.textContent = valeur;
                ligne.appendChild(cellule);
            });

        liste.appendChild(ligne);

        // Gestion des aliments
        let bloc = document.createElement("div");
        bloc.className = "aliment";

        let info = document.createElement("span");

        info.textContent = aliment.nom +
            " — Quantité : " + aliment.quantite;

        let actions = document.createElement("div");
        actions.className = "actions";

        let id = Number(aliment.id);

        actions.innerHTML = `
            <button onclick="modifierQuantite(${id}, -1)">
                -
            </button>

            <button onclick="modifierQuantite(${id}, 1)">
                +
            </button>

            <button class="btn-supprimer"
                onclick="supprimerAliment(${id})">
                Supprimer
            </button>
        `;

        bloc.appendChild(info);
        bloc.appendChild(actions);
        gestion.appendChild(bloc);
    });

    filtrerCategorie();
}

// Modifier la quantité d'un aliment
async function modifierQuantite(id, changement) {
    try {
        await envoyerDonnees("modifier_aliment.php", {
            id: id,
            changement: changement
        });

        await chargerAliments();

    } catch (error) {
        alert(error.message);
    }
}

// Supprimer un aliment
async function supprimerAliment(id) {
    try {
        await envoyerDonnees("supprimer_aliment.php", {
            id: id
        });

        await chargerAliments();

    } catch (error) {
        alert(error.message);
    }
}

// Filtrer les aliments par catégorie
function filtrerCategorie() {
    let categorie = document.getElementById("categorie").value;
    let liste = document.getElementById("liste-categories");

    liste.innerHTML = "";

    let resultat = aliments.filter(aliment =>
        categorie === "Tous" ||
        aliment.categorie === categorie
    );

    if (resultat.length === 0) {
        liste.textContent = "Aucun aliment dans cette catégorie.";
        return;
    }

    resultat.forEach(aliment => {

        let bloc = document.createElement("div");
        bloc.className = "categorie-card";

        bloc.textContent = aliment.nom +
            " — Quantité : " + aliment.quantite +
            " — " + aliment.categorie;

        liste.appendChild(bloc);
    });
}

// Assistant IA (version temporaire)
function demanderIA() {
    let question = document.getElementById("question").value.trim();
    let reponse = document.getElementById("reponse-ia");

    if (question === "") {
        reponse.textContent = "Veuillez écrire une question.";
        return;
    }

    reponse.textContent = "L'assistant IA sera bientôt disponible.";
}

// Initialisation de la page
chargerAliments();