const app = document.getElementById("app");

let formData = {};
let step = 2;

render();

function render() {

    switch(step){

        case 2:
            renderIntervention();
            break;

        case 3:
            renderResultat();
            break;
    }
}


function renderIntervention(){

    app.innerHTML = `
        
        <h2>Analyse de vos activités</h2>

        <h3>Quelles activités réalisez-vous ?</h3>
        

            <details class="assistant-nf">
                <summary>
                    ❓ Aide au choix Travaux / Intervention
                </summary>

                <p>
                    <strong>Je crée ou modifie l'installation</strong><br>
                    → Travaux électriques
                </p>

                <p>
                    <strong>Je dépanne ou remplace un matériel défaillant</strong><br>
                    → Intervention
                </p>

                <p><strong>Exemples :</strong></p>

                <ul>
                    <li>Ajouter une prise → Travaux</li>
                    <li>Tirer un nouveau câble → Travaux</li>
                    <li>Remplacer un contacteur défectueux → Intervention</li>
                    <li>Recherche de panne moteur → Intervention</li>
                    <li>Remplacer un tableau complet → Travaux</li>
                </ul>

                <button class="choice-btn"
                        onclick="renderAssistantTravaux()">
                    Cas particulier ? Lancez l'assistant
                </button>

            </details>

            

        <div class="aide-box">
            <strong>❓ Vous hésitez entre Travaux et Intervention ?</strong>

            <p>
                <strong>Travaux électriques :</strong>
                création, modification ou extension d'une installation.
            </p>

            <p>
                <strong>Intervention :</strong>
                dépannage, recherche de panne, remplacement d'un matériel,
                remise en service.
            </p>

            <button class="choice-btn"
                    onclick="renderAssistantTravaux()">
                M'aider à choisir
            </button>
        </div>
        <div class="activity-list">

            
            <label class="activity-card">

                <input type="checkbox" value="travaux">

                <strong>Travaux électriques</strong>

                <small>
                    Création, modification ou extension d'une installation électrique dans le cadre de travaux organisés.
                </small>
                <small class="help-link"
                    onclick="renderAssistantTravaux()">
                    ❓ Je ne sais pas si mon opération est un travail ou une intervention
                </small>
                <div class="sous-choix">

                    <label>
                        <input type="checkbox"
                            value="BT"
                            class="travaux-tension">
                        BT
                    </label>

                    <label>
                        <input type="checkbox"
                            value="HT"
                            class="travaux-tension">
                        HT
                    </label>

                </div>

                <div class="sous-choix">

                    <label>
                        <input type="radio"
                            name="roleTravaux"
                            value="executant">
                        Exécutant
                    </label>

                    <label>
                        <input type="radio"
                            name="roleTravaux"
                            value="charge">
                        Chargé de travaux
                    </label>

                </div>

            </label>
            <label class="activity-card">

                <div class="activity-title">
                    <input type="checkbox" value="intervention">
                    <strong>Interventions générales BT</strong>
                </div>

                <small>
                    Dépannage, recherche de panne, remplacement
                    et raccordement sur une installation existante.
                </small>

            </label>

            <label class="activity-card">

                <div class="activity-title">
                    <input type="checkbox" value="intervention_elementaire">
                    <strong>Interventions élémentaires BT</strong>
                </div>

                <small>
                    Opérations simples et limitées, comme certains
                    remplacements ou raccordements, dans les conditions
                    prévues pour les interventions élémentaires.
                </small>

            </label>

            <label class="activity-card operation-specifique">

                <strong>Opérations spécifiques</strong>

                    <small>
                        Essais, mesurages, vérifications ou manœuvres.
                    </small>

                    <details class="aide-operations">

                        <summary>
                            ❓ Quelle différence entre ces opérations ?
                        </summary>

                        <div class="aide-operations-contenu">

                            <p>
                                <strong>MANŒUVRES</strong><br>
                                Actionner un appareil électrique pour modifier
                                son état de fonctionnement. Effectuer des manoeuvres d'urgence
                                <br>
                                Exemple : réarmement d'un disjoncteur moteur.
                            </p>

                            <p>
                                <strong>MESURAGES</strong><br>
                                Mesurer une grandeur électrique. Effectuer une mesure dans un envirronement électrique.
                                <br>
                                Exemple : mesure de tension.
                            </p>

                            <p>
                                <strong>VÉRIFICATIONS</strong><br>
                                Contrôler l'état ou les caractéristiques
                                d'une installation.
                                <br>
                                Exemple : inspection d'une installation électrique.
                            </p>

                            <p>
                                <strong>ESSAIS</strong><br>
                                Tester le fonctionnement ou les performances
                                d'un équipement électrique.
                                <br>
                                Exemple : essais sur un banc de test.
                            </p>

                            <p class="aide-operations-attention">
                                ⚠ Ces habilitations concernent des opérations
                                spécifiques. Elles ne permettent pas, à elles
                                seules, de réaliser des travaux de modification
                                ou des interventions générales de dépannage.
                            </p>

                        </div>

                    </details>
                </small>

                <div class="sous-choix">

                    <label>
                        <input type="checkbox" value="manoeuvre">
                        Manœuvres
                    </label>

                    <label>
                        <input type="checkbox" value="mesurage">
                        Mesurages
                    </label>

                    <label>
                        <input type="checkbox" value="verification">
                        Vérifications
                    </label>

                    <label>
                        <input type="checkbox" value="essai">
                        Essais
                    </label>

                </div>

                <div class="sous-choix">

                    <label>
                        <input type="checkbox"
                            value="BT"
                            class="operation-tension">
                        BT
                    </label>

                    <label>
                        <input type="checkbox"
                            value="HT"
                            class="operation-tension">
                        HT
                        </label>

                        </div>

                        </label>

                        <label class="activity-card">
                            <input type="checkbox" value="consignation">

                <strong>Consignation</strong>

                <small>
                    Mise en sécurité d'une installation.
                </small>

                <div class="sous-choix">

                    <label>
                        <input type="checkbox" value="BT" class="consignation-tension">
                        BT
                    </label>

                    <label>
                        <input type="checkbox" value="HT" class="consignation-tension">
                        HT
                    </label>

                </div>

            </label>

            <label class="activity-card">

                <input type="checkbox" value="travaux_non_electriques">

                <strong>Travaux non électriques</strong>

                <small>
                    Intervention à proximité d'installations électriques.
                </small>

                <div class="sous-choix">

                    <label>
                        <input type="checkbox" value="BT" class="non-elec-tension">
                        BT
                    </label>

                    <label>
                        <input type="checkbox" value="HT" class="non-elec-tension">
                        HT
                    </label>

    </div>
    </label>

    </div>

        <div id="error-message" class="error-message"></div>

        <br>

        <div class="nav-buttons">

            <button class="choice-btn"
                onclick="saveActivities()">
                Obtenir ma recommandation →
            </button>

        </div>
        `;    

}


function renderResultat(){

    let resultats = new Set();

    if(formData.travauxBT){

        if(formData.roleTravaux === "executant"){
            resultats.add("B1V");
        }

        if(formData.roleTravaux === "charge"){
            resultats.add("B2V");
        }
    }

    if(formData.travauxHT){

        if(formData.roleTravaux === "executant"){
            resultats.add("H1V");
        }

        if(formData.roleTravaux === "charge"){
            resultats.add("H2V");
        }
    }
    

    if(formData.activites.includes("intervention")){
        resultats.add("BR");
    }
    if(formData.activites.includes("intervention_elementaire")){
        resultats.add("BS");
    }
    if(formData.activites.includes("manoeuvre")){

        if(formData.operationBT){
            resultats.add("BE Manoeuvre");
        }

        if(formData.operationHT){
            resultats.add("HE Manoeuvre");
        }
    }

    if(formData.activites.includes("mesurage")){

        if(formData.operationBT){
            resultats.add("BE Mesurage");
        }

        if(formData.operationHT){
            resultats.add("HE Mesurage");
        }
    }

    if(formData.activites.includes("verification")){

        if(formData.operationBT){
            resultats.add("BE Vérification");
        }

        if(formData.operationHT){
            resultats.add("HE Vérification");
        }
    }

    if(formData.activites.includes("essai")){

        if(formData.operationBT){
            resultats.add("BE Essai");
        }

        if(formData.operationHT){
            resultats.add("HE Essai");
        }
    }
    
    if(formData.consignationBT){
        resultats.add("BC");
    }

    if(formData.consignationHT){
        resultats.add("HC");
    }

    if(formData.nonElecBT){
        resultats.add("B0");
    }

    if(formData.nonElecHT){
        resultats.add("H0");
    }

    let recommandation = "";

    if(resultats.has("BR") && resultats.has("BC")){

        recommandation =
            "Une formation combinée BR / BC pourrait être adaptée à votre activité.";

    }

    app.innerHTML = `
        <h2>Résultat</h2>

        <h3>Vos habilitations recommandées</h3>

        <ul>
            ${Array.from(resultats)
            .map(item => `<li>⚡ ${item}</li>`)
            .join("")}
        </ul>

        ${recommandation ? `
        <div class="recommandation-box">

            <strong>Recommandation CRISA :</strong><br>

            ${recommandation}

        </div>
        ` : ""}
        <div class="warning-box">

            <strong>Important :</strong>

            Les habilitations proposées constituent une aide
            au choix.

            Conformément à la NF C 18-510, l'habilitation
            définitive est délivrée par l'employeur après
            analyse des tâches réellement confiées.

        </div>

        <div class="cas-limites-box">

            <strong>⚠ Cas nécessitant une analyse complémentaire</strong>

            <ul>
                <li>
                    Remplacement d'un contacteur, disjoncteur ou relais :
                    selon le contexte, l'opération peut relever d'une
                    intervention (BR) ou de travaux électriques.
                </li>

                <li>
                    Remplacement complet d'un tableau électrique :
                    généralement considéré comme des travaux électriques.
                </li>

                <li>
                    Ajout ou extension de circuits :
                    généralement considéré comme des travaux électriques.
                </li>

                <li>
                    Recherche de pannes, dépannage et remise en service :
                    généralement considérés comme des interventions.
                </li>

                <li>
                    En cas de doute, analyser la tâche réelle confiée,
                    l'organisation du chantier et les responsabilités
                    définies par l'employeur.
                </li>

            </ul>

        </div>
        <br>

        <button class="choice-btn"
            onclick="renderAssistantTravaux()">
            Je ne sais pas si c'est un travail ou une intervention
        </button>

        <br><br>
        <div class="devis-section">

            <h3>Besoin d'une formation adaptée à vos activités ?</h3>

            <p>
                Contactez CRISA Formation pour obtenir
                un devis personnalisé.
            </p>

            <a href="https://www.crisaformation.com/contact"
            target="_blank"
            rel="noopener noreferrer"
            class="devis-btn">
                📩 Demander un devis
            </a>

        </div>

        <button class="choice-btn"
            onclick="restartApp()">
            Recommencer
        </button>
    `;
}
function afficherErreur(message){

    const zoneErreur =
        document.getElementById("error-message");

    if(!zoneErreur) return;

    zoneErreur.innerHTML = message;
    zoneErreur.style.display = "block";
}

function saveActivities(){

    const checked =
        document.querySelectorAll("input[type='checkbox']:checked");
        document
            .querySelectorAll(".activity-card")
            .forEach(card => card.classList.remove("erreur"));
    const zoneErreur =
        document.getElementById("error-message");

    if(zoneErreur){

        zoneErreur.style.display = "none";
        zoneErreur.innerHTML = "";

    }
      
    formData.activites = [];

    checked.forEach(item => {
        formData.activites.push(item.value);
    });

    formData.travauxBT =
        document.querySelector(".travaux-tension[value='BT']")?.checked || false;

    formData.travauxHT =
        document.querySelector(".travaux-tension[value='HT']")?.checked || false;

    formData.roleTravaux =
        document.querySelector("input[name='roleTravaux']:checked")?.value || null;

    formData.consignationBT =
        document.querySelector(".consignation-tension[value='BT']")?.checked || false;

    formData.consignationHT =
        document.querySelector(".consignation-tension[value='HT']")?.checked || false;

    formData.nonElecBT =
        document.querySelector(".non-elec-tension[value='BT']")?.checked || false;

    formData.nonElecHT =
        document.querySelector(".non-elec-tension[value='HT']")?.checked || false;
    formData.operationBT =
        document.querySelector(".operation-tension[value='BT']")?.checked || false;

    formData.operationHT =
        document.querySelector(".operation-tension[value='HT']")?.checked || false;
    const travaux =
        formData.activites.includes("travaux");

    if(travaux){

        const bt =
            document.querySelector(".travaux-tension[value='BT']")?.checked;

        const ht =
            document.querySelector(".travaux-tension[value='HT']")?.checked;

        if(!bt && !ht){

            document
                .querySelector(".travaux-tension")
                .closest(".activity-card")
                

            afficherErreur(
                "⚠ Pour les travaux électriques, vous devez préciser BT, HT ou les deux."
            );

            return;
        }

        if(!formData.roleTravaux){

            afficherErreur(
                "⚠ Pour les travaux électriques, veuillez préciser si vous êtes Exécutant ou Chargé de travaux."
            );

            return;
        }
    }
    const consignation =
        formData.activites.includes("consignation");

    if(consignation){

        const bt =
            document.querySelector(".consignation-tension[value='BT']")?.checked;

        const ht =
            document.querySelector(".consignation-tension[value='HT']")?.checked;

        if(!bt && !ht){

            document
                .querySelector(".consignation-tension")
                .closest(".activity-card")
                

            afficherErreur(
                "⚠ Pour la consignation, vous devez préciser BT, HT ou les deux."
            );


            return;
        }
    }
    const nonElec =
        formData.activites.includes("travaux_non_electriques");

    if(nonElec){

        const bt =
            document.querySelector(".non-elec-tension[value='BT']")?.checked;

        const ht =
            document.querySelector(".non-elec-tension[value='HT']")?.checked;

        if(!bt && !ht){

            document
                .querySelector(".non-elec-tension")
                .closest(".activity-card")
                

            afficherErreur(
                "⚠ Pour les travaux non électriques, vous devez préciser BT, HT ou les deux."
            );

            return;
        }
    }
    const operationSpecifique =

        formData.activites.includes("manoeuvre") ||
        formData.activites.includes("mesurage") ||
        formData.activites.includes("verification") ||
        formData.activites.includes("essai");

    if(operationSpecifique){

        const bt =
            document.querySelector(".operation-tension[value='BT']")?.checked;

        const ht =
            document.querySelector(".operation-tension[value='HT']")?.checked;

        if(!bt && !ht){

            afficherErreur(
                "⚠ Pour les opérations spécifiques, vous devez préciser BT, HT ou les deux."
            );

            return;
        }
    }
    step = 3;

    render();
}



function restartApp(){

    formData = {};

    step = 2;

    render();
}
function renderAssistantTravaux() {
    assistantEtape = 1;
    app.innerHTML = `
        <div class="assistant-card">
            <h2>Assistant Travaux ou Intervention ?</h2>

            <div id="question-zone">
                <p id="question">
                    L'opération consiste-t-elle principalement à rechercher une panne, dépanner ou remplacer un matériel défectueux ?
                </p>

                <div class="btn-group">
                    <button onclick="reponse('oui')">Oui</button>
                    <button onclick="reponse('non')">Non</button>
                </div>
            </div>

            <div id="resultat-zone" style="display:none;">
                <h3 id="type-operation"></h3>
                <p id="explication"></p>
                <div id="vigilance"></div>

                <br>

                <button class="choice-btn"
                        onclick="restartAssistant()">
                    Recommencer l'analyse
                </button>

                <br><br>

                <button class="choice-btn"
                        onclick="retourQuestionnaire()">
                    ← Retour au questionnaire
                </button>
            </div>
        </div>
    `;
}
let assistantEtape = 1;

function reponse(valeur){

    if(assistantEtape === 1){

        if(valeur === "oui"){

            document.getElementById("question").innerHTML =
            "L'installation est-elle déjà en service ?";

            assistantEtape = 2;
            return;
        }

        document.getElementById("question").innerHTML =
        "L'opération crée-t-elle ou modifie-t-elle un circuit électrique ?";

        assistantEtape = 10;
        return;
    }

    if(assistantEtape === 2){

        document.getElementById("question-zone").style.display = "none";
        document.getElementById("resultat-zone").style.display = "block";

        if(valeur === "oui"){

            document.getElementById("type-operation").innerHTML =
            "INTERVENTION ÉLECTRIQUE";

            document.getElementById("explication").innerHTML =
            "Vous avez indiqué un dépannage ou un remplacement sur une installation déjà en service.";

            document.getElementById("vigilance").innerHTML =
            "Orientation habituelle : BR.";

        }else{

            document.getElementById("type-operation").innerHTML =
            "CAS À ANALYSER";

            document.getElementById("explication").innerHTML =
            "Une opération de dépannage concerne normalement une installation déjà en service.";

            document.getElementById("vigilance").innerHTML =
            "Vérifiez avec votre formateur ou votre chargé d'exploitation.";
        }

        return;
    }

    if(assistantEtape === 10){

        document.getElementById("question-zone").style.display = "none";
        document.getElementById("resultat-zone").style.display = "block";

        document.getElementById("type-operation").innerHTML =
        "TRAVAUX ÉLECTRIQUES";

        document.getElementById("explication").innerHTML =
        "Cette opération correspond plutôt à une création, modification ou extension d'installation.";

        document.getElementById("vigilance").innerHTML =
        "Orientation habituelle : B1V / B2V ou H1V / H2V.";

        return;
    }
}

function restartAssistant(){

    assistantEtape = 1;

    renderAssistantTravaux();
}
function retourQuestionnaire() {

    step = 2;

    render();
}