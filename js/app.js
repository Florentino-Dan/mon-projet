// ==========================
// DONNÉES
// ==========================
let incidents = [];
let prochainId = 1;

// ==========================
// FONCTION DATE
// ==========================
const formaterDate = (dateISO) => {
    const d = new Date(dateISO);

    const annee = d.getFullYear();
    const mois = String(d.getMonth() + 1).padStart(2, "0");
    const jour = String(d.getDate()).padStart(2, "0");
    const heures = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");

    return `${annee}-${mois}-${jour} ${heures}:${minutes}`;
};

// ==========================
// AFFICHER LES INCIDENTS
// ==========================
const rafraichirListe = () => {

    const tbody = document.getElementById("tbody-incidents");

    // vider le tableau
    tbody.innerText = "";

    // trier du plus récent au plus ancien
    incidents.sort((a, b) => new Date(b.dateCreation) - new Date(a.dateCreation));

    incidents.forEach((incident) => {

        const tr = document.createElement("tr");

        const tdId = document.createElement("td");
        tdId.innerText = incident.id;

        const tdTitre = document.createElement("td");
        tdTitre.innerText = incident.titre;

        const tdGravite = document.createElement("td");
        tdGravite.innerText = incident.gravite;

        const tdStatut = document.createElement("td");
        tdStatut.innerText = incident.statut;

        const tdDate = document.createElement("td");
        tdDate.innerText = formaterDate(incident.dateCreation);

        const tdActions = document.createElement("td");

        const btnDetails = document.createElement("button");
        btnDetails.innerText = "Détails";
        btnDetails.classList.add("btn", "btn-sm", "btn-info", "me-1");

        const btnModifier = document.createElement("button");
        btnModifier.innerText = "Modifier";
        btnModifier.classList.add("btn", "btn-sm", "btn-warning", "me-1");

        const btnSupprimer = document.createElement("button");
        btnSupprimer.innerText = "Supprimer";
        btnSupprimer.classList.add("btn", "btn-sm", "btn-danger");

        tdActions.appendChild(btnDetails);
        tdActions.appendChild(btnModifier);
        tdActions.appendChild(btnSupprimer);

        tr.appendChild(tdId);
        tr.appendChild(tdTitre);
        tr.appendChild(tdGravite);
        tr.appendChild(tdStatut);
        tr.appendChild(tdDate);
        tr.appendChild(tdActions);

        tbody.appendChild(tr);
    });

    // compteur
    document.getElementById("compteur").innerText =
        `${incidents.length} incident(s) au total`;

    // message si vide
    const msgVide = document.getElementById("msg-vide");

    if (incidents.length === 0) {
        msgVide.classList.remove("d-none");
    } else {
        msgVide.classList.add("d-none");
    }
};

// ==========================
// CRÉER UN INCIDENT
// ==========================
document.getElementById("btn-enregistrer-creer")
.addEventListener("click", () => {

    const titre = document.getElementById("creer-titre").value.trim();
    const description = document.getElementById("creer-description").value.trim();
    const gravite = document.getElementById("creer-gravite").value;
    const statut = document.getElementById("creer-statut").value;

    const erreur = document.getElementById("erreur-creer");

    // validation
    if (titre.length < 3 || gravite === "" || statut === "") {
        erreur.innerText = "Veuillez remplir les champs obligatoires.";
        erreur.classList.remove("d-none");
        return;
    }

    erreur.classList.add("d-none");

    // créer objet
    const nouvelIncident = {
        id: prochainId++,
        titre: titre,
        description: description,
        gravite: gravite,
        statut: statut,
        dateCreation: new Date().toISOString()
    };

    // ajouter au tableau
    incidents.push(nouvelIncident);

    // rafraîchir affichage
    rafraichirListe();

    // fermer modal 
    const modal = bootstrap.Modal.getInstance(
        document.getElementById("modal-creer")
    );
    modal.hide();

    // reset formulaire
    document.getElementById("form-creer").reset();
});

// ==========================
// INITIALISATION
// ==========================
rafraichirListe();