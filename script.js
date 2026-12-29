let Enfants = JSON.parse(localStorage.getItem("enfants")) || [];

function sauvegarder() {
    localStorage.setItem("enfants", JSON.stringify(Enfants));
}

document.getElementById("formEnfants").addEventListener("submit", function (event) {
    event.preventDefault();

    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;
    let age = document.getElementById("age").value;
    let sexe = document.getElementById("sexe").value;
    let nationalite = document.getElementById("nationalite").value;

    if (nom === "" || prenom === "" || age === "" || sexe === "" || nationalite === "") {
        alert("Veuillez remplir tous les champs.");
        return;
    }

    let nouveauEnfants = {
        nom: nom,
        prenom: prenom,
        age: age,
        sexe: sexe,
        nationalite: nationalite
    };

    Enfants.push(nouveauEnfants);
    afficherEnfants();
    sauvegarder();
    document.getElementById("formEnfants").reset();
});

function afficherEnfants() {
    let liste = document.getElementById("listeEnfants");
    liste.innerHTML = "";

    if (Enfants.length === 0) {
        const tr = liste.insertRow();
        const td = tr.insertCell();
        td.colSpan = 6;
        td.className = "vide";
        td.textContent = "Aucun enfant pour le moment.";
        return;
    }

    Enfants.forEach(function (enfants, index) {
        liste.innerHTML += `
            <tr>
                <td>${enfants.nom}</td>
                <td>${enfants.prenom}</td>
                <td>${enfants.age}</td>
                <td>${enfants.sexe}</td>
                <td>${enfants.nationalite}</td>
                <td>
                    <button class="modifier" onclick="modifierEnfants(${index})">Modifier</button>
                    <button class="supprimer" onclick="supprimerEnfants(${index})">Supprimer</button>
                </td>
            </tr>
        `;
    });
}

function modifierEnfants(index) {
    let nouveauNom = prompt("Entrez le nouveau nom :");
    let nouveauPrenom = prompt("Entrez le nouveau prénom");
    let nouvelAge = prompt("Entrez le nouvel age");
    let nouveauSexe = prompt("Entrez le nouveau sexe");
    let nouvelleNationalite = prompt("Entrez la nouvelle nationalite");

    if (nouveauNom !== null && nouveauNom.trim() !== "") {
        Enfants[index].nom = nouveauNom;
    }
    if (nouveauPrenom !== null && nouveauPrenom.trim() !== "") {
        Enfants[index].prenom = nouveauPrenom;
    }
    if (nouvelAge !== null && nouvelAge.trim() !== "") {
        Enfants[index].age = nouvelAge;
    }
    if (nouveauSexe !== null && nouveauSexe.trim() !== "") {
        Enfants[index].sexe = nouveauSexe;
    }
    if (nouvelleNationalite !== null && nouvelleNationalite.trim() !== "") {
        Enfants[index].nationalite = nouvelleNationalite;
    }

    afficherEnfants();
    sauvegarder();
}

function supprimerEnfants(index) {
    let confirmation = confirm("Êtes-vous sûre de vouloir supprimer cet enfants ?");
    if (confirmation) {
        Enfants.splice(index, 1);
        afficherEnfants();
        sauvegarder();
    }
}

afficherEnfants();