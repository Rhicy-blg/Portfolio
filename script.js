const bouton = document.querySelector(".menu-burger");
const nav = document.querySelector(".nav-principale");

bouton.addEventListener("click", function () {
    nav.classList.toggle("ouvert");
    })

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
        valueMissing: "Ecris ton message.",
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

formulaire.querySelector("button").addEventListener("mousedown", function (event) {
  event.preventDefault();
});

const champMessage = document.querySelector("#message");
const compteur = document.querySelector("#compteur");

champMessage.addEventListener("input", function () {
  compteur.textContent = champMessage.value.length + " / 500";
});