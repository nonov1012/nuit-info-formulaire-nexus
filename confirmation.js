// Nexus Connecté - Script de confirmation personnalisée
// Nuit de l'Info 2025

class NexusConfirmation {
    constructor() {
        this.data = null;
        this.init();
    }

    init() {
        // Récupérer les données du formulaire
        const storedData = localStorage.getItem('nexusFormData');

        if (!storedData) {
            // Rediriger vers le formulaire si pas de données
            window.location.href = 'index.html';
            return;
        }

        this.data = JSON.parse(storedData);
        this.renderConfirmation();
        this.createStars();

        // Bouton de partage
        document.getElementById('shareBtn').addEventListener('click', () => this.shareContribution());
    }

    renderConfirmation() {
        const messageDiv = document.getElementById('confirmationMessage');
        const yearMessageDiv = document.getElementById('yearMessage');
        const nextStepsList = document.getElementById('nextStepsList');
        const impactSection = document.getElementById('impactSection');

        const mission = this.data.mission;
        const nom = this.data.nom || 'Voyageur';

        // Message personnalisé selon la mission
        const messages = {
            contact: {
                title: `Salutations, ${nom} ! 👋`,
                content: `Ton message a bien été acheminé vers nos serveurs centraux 📡.
                Nos <strong>Agents de Support</strong> 🕵️ analyseront ta requête avec attention et te répondront sous peu.`,
                year: `Ton message en ${this.data.annee} est précieux pour améliorer notre Nexus et renforcer nos liens communautaires ! 📈`,
                steps: [
                    '📨 Ton message est en cours de traitement',
                    '🔍 Un agent va analyser ta demande',
                    '📧 Réponse dans les 48-72 heures',
                    '✅ Tu recevras une notification par email'
                ],
                impact: this.getContactImpact()
            },
            don: {
                title: `Un immense 'GG', ${nom} ! 🏆`,
                content: `Ton <strong>Don de Ressources</strong> 💎 est une véritable bénédiction pour notre cause 🙏.
                Cette contribution va directement alimenter nos projets et permettre de transformer des vies.`,
                year: `Ton soutien en ${this.data.annee} est crucial pour notre progression ! Ensemble, nous construisons un avenir meilleur. 🚀`,
                steps: [
                    '✅ Ton don a été enregistré',
                    '📄 Un reçu fiscal te sera envoyé par email',
                    '📊 Tu pourras suivre l\'utilisation de ton don',
                    '💌 Rapports trimestriels sur nos projets'
                ],
                impact: this.getDonImpact()
            },
            benevolat: {
                title: `Bienvenue dans la Guilde, ${nom} ! 🛡️`,
                content: `Ta candidature pour rejoindre nos <strong>Bénévoles d'Élite</strong> ⚔️ a été transmise avec succès !
                Ton énergie et tes compétences vont renforcer considérablement notre communauté.`,
                year: `L'année ${this.data.annee} sera marquée par ton engagement ! Ensemble, nous allons accomplir de grandes choses. 💪`,
                steps: [
                    '📋 Ton profil est en cours d\'examen',
                    '📞 Un coordinateur te contactera sous 5 jours',
                    '🎓 Formation et intégration à la guilde',
                    '🚀 Début de tes premières missions'
                ],
                impact: this.getBenevolatImpact()
            },
            info: {
                title: `Salutations, ${nom} ! 👋`,
                content: `Ta <strong>Demande d'Information</strong> 📚 a bien été reçue !
                Nos Archives Numériques sont en train de compiler les données les plus pertinentes pour toi.`,
                year: `En ${this.data.annee}, nous nous engageons à fournir des informations claires et transparentes sur toutes nos actions ! 📖`,
                steps: [
                    '📥 Ta demande est enregistrée',
                    '🔎 Recherche d\'informations pertinentes',
                    '📨 Réponse détaillée dans les 48 heures',
                    '📞 Possibilité d\'échange téléphonique si besoin'
                ],
                impact: this.getInfoImpact()
            }
        };

        const config = messages[mission];

        // Afficher le message principal
        messageDiv.innerHTML = `
            <h2>${config.title}</h2>
            <p>${config.content}</p>
        `;

        // Message sur l'année
        yearMessageDiv.textContent = config.year;

        // Prochaines étapes
        nextStepsList.innerHTML = config.steps
            .map(step => `<li>${step}</li>`)
            .join('');

        // Section impact
        impactSection.innerHTML = config.impact;
    }

    getContactImpact() {
        const sujet = this.data.sujet || 'general';
        const sujets = {
            general: 'Questions générales',
            technique: 'Support technique',
            partenariat: 'Développement de partenariats',
            autre: 'Demandes diverses'
        };

        return `
            <div class="impact-card">
                <h3>📊 Impact de ton message</h3>
                <div class="stat-grid">
                    <div class="stat-item">
                        <span class="stat-value">⚡</span>
                        <span class="stat-label">Catégorie : ${sujets[sujet]}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${this.data.urgence === 'urgent' ? '🔴' : this.data.urgence === 'important' ? '🟡' : '🟢'}</span>
                        <span class="stat-label">Priorité : ${this.data.urgence || 'normal'}</span>
                    </div>
                </div>
                <p class="impact-text">Chaque message nous aide à mieux comprendre les besoins de notre communauté en ${this.data.annee} !</p>
            </div>
        `;
    }

    getDonImpact() {
        const montant = this.data.montant || 0;
        const recurrence = this.data.recurrence || 'ponctuel';
        const projet = this.data.projet || 'general';

        const projets = {
            general: 'nos actions globales',
            projet2025: 'le <strong>Projet Nexus 2025</strong> - développement de notre plateforme communautaire',
            education: 'le <strong>Programme Éducation</strong> - formation de 500 jeunes au numérique',
            environnement: 'l\'<strong>Initiative Environnementale</strong> - réduction de notre empreinte carbone'
        };

        const recurrences = {
            ponctuel: 'unique',
            mensuel: 'mensuel',
            annuel: 'annuel'
        };

        // Calcul d'impact fictif
        const impactExamples = {
            10: '1 enfant formé au code',
            25: '5 repas pour des familles dans le besoin',
            50: '1 journée d\'atelier éducatif',
            100: '1 ordinateur reconditionné pour une école'
        };

        const impact = impactExamples[montant] || `${Math.floor(montant / 10)} actions concrètes`;

        return `
            <div class="impact-card special">
                <h3>💖 L'impact de ton don en ${this.data.annee}</h3>
                <div class="donation-summary">
                    <div class="donation-amount">
                        <span class="amount">${montant}€</span>
                        <span class="frequency">(Don ${recurrences[recurrence]})</span>
                    </div>
                </div>
                <div class="impact-details">
                    <p><strong>Ton don va financer :</strong> ${projets[projet]}</p>
                    <p class="concrete-impact">✨ Concrètement : <strong>${impact}</strong></p>
                    ${this.data.anonyme ? '<p class="anonyme-notice">🎭 Ton don est anonyme - merci pour ta discrétion !</p>' : ''}
                </div>
                <div class="goal-progress">
                    <h4>🎯 Objectif 2025</h4>
                    <p>Grâce à toi, nous pouvons avancer sur nos projets ambitieux pour cette année ${this.data.annee} !</p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 67%"></div>
                    </div>
                    <p class="progress-text">67% de notre objectif annuel atteint grâce à des donateurs comme toi ! 🚀</p>
                </div>
            </div>
        `;
    }

    getBenevolatImpact() {
        const competences = this.data.competences || [];
        const disponibilite = this.data.disponibilite || 'flexible';

        const competencesLabels = {
            dev: '💻 Développement',
            design: '🎨 Design',
            communication: '📣 Communication',
            event: '🎪 Événements',
            autre: '🌟 Autres talents'
        };

        const disponibilites = {
            'quelques-heures': 'Quelques heures par mois',
            'regulier': 'Engagement régulier',
            'ponctuel': 'Événements ponctuels',
            'flexible': 'Flexible'
        };

        const competencesHTML = Array.isArray(competences)
            ? competences.map(c => `<span class="badge">${competencesLabels[c] || c}</span>`).join(' ')
            : '<span class="badge">🌟 Tes talents</span>';

        return `
            <div class="impact-card">
                <h3>⚔️ Ton profil de Chevalier</h3>
                <div class="volunteer-profile">
                    <div class="profile-section">
                        <h4>Compétences :</h4>
                        <div class="badges-container">${competencesHTML}</div>
                    </div>
                    <div class="profile-section">
                        <h4>Disponibilité :</h4>
                        <p>⏰ ${disponibilites[disponibilite]}</p>
                    </div>
                </div>
                <div class="volunteer-impact">
                    <h4>🌟 L'impact de ton engagement en ${this.data.annee}</h4>
                    <p>En rejoignant notre guilde, tu vas :</p>
                    <ul>
                        <li>🤝 Contribuer à des projets qui impactent des centaines de vies</li>
                        <li>📚 Développer de nouvelles compétences avec nos formations</li>
                        <li>🎉 Participer à des événements extraordinaires</li>
                        <li>💪 Faire partie d'une communauté engagée et bienveillante</li>
                    </ul>
                </div>
            </div>
        `;
    }

    getInfoImpact() {
        const categorie = this.data.categorieInfo || 'association';

        const categories = {
            association: 'notre association et notre mission',
            projets: 'nos projets en cours et à venir',
            benevolat: 'les opportunités de bénévolat',
            dons: 'les modalités de dons',
            partenariat: 'nos partenariats stratégiques',
            autre: 'informations diverses'
        };

        return `
            <div class="impact-card">
                <h3>📚 Ta recherche d'information</h3>
                <div class="info-summary">
                    <p><strong>Sujet :</strong> ${categories[categorie]}</p>
                    <p><strong>Mode de réponse :</strong> ${this.data.preference || 'email'}</p>
                </div>
                <div class="transparency-section">
                    <h4>🔍 Notre engagement transparence ${this.data.annee}</h4>
                    <p>Nous croyons en la transparence totale ! Cette année ${this.data.annee}, nous publions :</p>
                    <ul>
                        <li>📊 Rapports financiers trimestriels</li>
                        <li>📈 Indicateurs d'impact en temps réel</li>
                        <li>🎥 Vidéos de terrain de nos actions</li>
                        <li>💬 Sessions Q&R mensuelles en direct</li>
                    </ul>
                </div>
            </div>
        `;
    }

    shareContribution() {
        const mission = this.data.mission;
        const texts = {
            contact: `Je viens de contacter le Nexus Connecté ! 🚀`,
            don: `Je viens de faire un don au Nexus pour soutenir leurs projets en ${this.data.annee} ! 💰✨`,
            benevolat: `Je rejoins la Guilde des Bénévoles du Nexus ! 🛡️ Qui veut me rejoindre ?`,
            info: `En quête d'informations sur le Nexus Connecté ! 📚`
        };

        const text = texts[mission] || 'Je suis connecté au Nexus !';

        // Simulation du partage (à adapter selon les besoins réels)
        if (navigator.share) {
            navigator.share({
                title: 'Nexus Connecté - Nuit de l\'Info 2025',
                text: text + ' #NuitDeLInfo2025 #NexusConnecte',
                url: window.location.origin
            }).catch(() => {
                this.fallbackShare(text);
            });
        } else {
            this.fallbackShare(text);
        }
    }

    fallbackShare(text) {
        const shareText = text + ' #NuitDeLInfo2025 #NexusConnecte';

        // Copier dans le presse-papier
        if (navigator.clipboard) {
            navigator.clipboard.writeText(shareText).then(() => {
                alert('✅ Texte copié ! Tu peux maintenant le partager sur tes réseaux sociaux ! 🎉');
            });
        } else {
            alert('📤 Partage ce message : ' + shareText);
        }
    }

    createStars() {
        const starsContainer = document.querySelector('.stars');
        const starCount = 100;

        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.animationDelay = `${Math.random() * 3}s`;
            star.style.opacity = Math.random();
            starsContainer.appendChild(star);
        }
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    new NexusConfirmation();
});
