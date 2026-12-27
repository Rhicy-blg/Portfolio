const bouton = document.querySelector(".menu-burger");
const nav = document.querySelector(".nav-principale");

bouton.addEventListener("click", function () {
    nav.classList.toggle("ouvert");
});

const messages = {
    nom: {
        valueMissing: "Indique ton nom.",
        tooShort: "Ton nom doit contenir au moins deux (2) caractères."
    },
    email: {
        valueMissing: "Indique ton adresse e-mail.",
        typeMismatch: "Vérifie ton adresse, format prenom@domaine.com."
    },
    message: {
        valueMissing: "Écris ton message.",
        tooShort: "Ton message doit contenir au moins dix (10) caractères."
    }
};

const formulaire = document.querySelector("#formulaire-contact");
const champs = formulaire.querySelectorAll("[required]");

function trouverZone(champ) {
    return document.querySelector("#erreur-" + champ.name);
}

function verifierChamp(champ) {
    const textes = messages[champ.name];
    let texte = "";
    let valide = false;

    if (champ.validity.valueMissing || champ.value.trim() === "") {
        texte = textes.valueMissing;
    } else if (champ.validity.typeMismatch) {
        texte = textes.typeMismatch;
    } else if (champ.validity.tooShort) {
        texte = textes.tooShort;
    } else {
        valide = true;
    }

    trouverZone(champ).textContent = texte;
    champ.setAttribute("aria-invalid", !valide);
    return valide;
}

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();
    let premierInvalide = null;

    champs.forEach(function (champ) {
        const valide = verifierChamp(champ);
        if (!valide && premierInvalide === null) {
            premierInvalide = champ;
        }
    });

    if (premierInvalide === null) {
        formulaire.submit();
    } else {
        premierInvalide.focus();
    }
});

champs.forEach(function (champ) {
    champ.addEventListener("blur", function () {
        verifierChamp(champ);
    });
    champ.addEventListener("input", function () {
        if (trouverZone(champ).textContent !== "") {
            verifierChamp(champ);
        }
    });
});


const champMessage = document.querySelector("#message");
const compteur = document.querySelector("#compteur");

champMessage.addEventListener("input", function () {
    compteur.textContent = champMessage.value.length + " / 500";
});

const conteneurCartes = document.querySelector(".cartes");
const messageServices = document.querySelector("#message-services");
const boutonReessayer = document.querySelector("#reessayer-services");

async function chargerServices() {
    messageServices.textContent = "Chargement…";
    conteneurCartes.innerHTML = "";
    boutonReessayer.classList.add("hidden");

    try {
        const reponse = await fetch("services.json");
        if (!reponse.ok) {
            throw new Error("Statut " + reponse.status);
        }
        const services = await reponse.json();

        conteneurCartes.innerHTML = "";
        if (services.length === 0) {
            messageServices.textContent = "Aucun service pour le moment.";
            return;
        }

        services.forEach(function (service) {
            const carte = document.createElement("div");
            carte.classList.add("carte");
            const titre = document.createElement("h3");
            titre.textContent = service.titre;
            const texte = document.createElement("p");
            texte.textContent = service.texte;
            carte.appendChild(titre);
            carte.appendChild(texte);
            conteneurCartes.appendChild(carte);
        });
        messageServices.textContent = "";
    } catch (erreur) {
        console.error(erreur);
        messageServices.textContent = "Impossible de charger les services pour le moment.";
        boutonReessayer.classList.remove("hidden");
    }
}

boutonReessayer.addEventListener("click", chargerServices);
chargerServices();