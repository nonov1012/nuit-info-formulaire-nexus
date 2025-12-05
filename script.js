// Nexus Connecté - Script d'interaction dynamique
// Nuit de l'Info 2025

class NexusForm {
    constructor() {
        this.form = document.getElementById('nexusForm');
        this.missionSelect = document.getElementById('mission');
        this.commonFields = document.getElementById('commonFields');
        this.captchaSection = document.getElementById('captchaSection');
        this.formActions = document.getElementById('formActions');

        // Sections dynamiques
        this.dynamicSections = {
            contact: document.getElementById('contactFields'),
            don: document.getElementById('donFields'),
            benevolat: document.getElementById('benevolatFields'),
            info: document.getElementById('infoFields')
        };

        this.currentCaptchaAnswer = null;

        this.init();
    }

    init() {
        // Écouteur sur la sélection de mission
        this.missionSelect.addEventListener('change', () => this.handleMissionChange());

        // Gestion des boutons de montant
        this.setupDonationButtons();

        // Génération du captcha
        this.generateCaptcha();

        // Soumission du formulaire
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Création des étoiles animées
        this.createStars();
    }

    handleMissionChange() {
        const mission = this.missionSelect.value;

        // Masquer toutes les sections dynamiques
        Object.values(this.dynamicSections).forEach(section => {
            section.classList.add('hidden');
            // Désactiver les champs requis
            section.querySelectorAll('[required]').forEach(field => {
                field.removeAttribute('required');
            });
        });

        if (mission) {
            // Afficher les champs communs
            this.commonFields.classList.remove('hidden');
            this.commonFields.classList.add('fade-in');

            // Afficher la section spécifique
            if (this.dynamicSections[mission]) {
                this.dynamicSections[mission].classList.remove('hidden');
                this.dynamicSections[mission].classList.add('fade-in');

                // Réactiver les champs requis pour cette section
                this.setRequiredFields(mission);
            }

            // Afficher le captcha et le bouton
            this.captchaSection.classList.remove('hidden');
            this.captchaSection.classList.add('fade-in');
            this.formActions.classList.remove('hidden');
            this.formActions.classList.add('fade-in');
        } else {
            this.commonFields.classList.add('hidden');
            this.captchaSection.classList.add('hidden');
            this.formActions.classList.add('hidden');
        }
    }

    setRequiredFields(mission) {
        const requiredFieldsByMission = {
            contact: ['sujet', 'message'],
            don: ['montant', 'recurrence'],
            benevolat: ['disponibilite', 'motivation'],
            info: ['categorieInfo', 'question']
        };

        const fields = requiredFieldsByMission[mission] || [];
        fields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) field.setAttribute('required', 'required');
        });
    }

    setupDonationButtons() {
        const montantButtons = document.querySelectorAll('.montant-btn');
        const montantInput = document.getElementById('montant');

        montantButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();

                // Retirer la classe active de tous les boutons
                montantButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const montant = btn.dataset.montant;

                if (montant === 'autre') {
                    montantInput.classList.remove('hidden');
                    montantInput.focus();
                    montantInput.value = '';
                    montantInput.setAttribute('required', 'required');
                } else {
                    montantInput.classList.add('hidden');
                    montantInput.value = montant;
                    montantInput.removeAttribute('required');
                }
            });
        });
    }

    generateCaptcha() {
        const operations = [
            { q: 'Combien font 7 + 3 ?', a: '10' },
            { q: 'Combien font 15 - 8 ?', a: '7' },
            { q: 'Combien font 4 × 3 ?', a: '12' },
            { q: 'Combien font 20 ÷ 4 ?', a: '5' },
            { q: 'Combien font 9 + 6 ?', a: '15' },
            { q: 'Quelle est la première lettre de "Axolotl" ?', a: 'a' },
            { q: 'Année actuelle (AAAA) ?', a: '2025' },
            { q: 'Combien font 8 × 2 ?', a: '16' }
        ];

        const randomOp = operations[Math.floor(Math.random() * operations.length)];
        document.getElementById('captchaQuestion').textContent = randomOp.q;
        this.currentCaptchaAnswer = randomOp.a.toLowerCase();
    }

    validateCaptcha() {
        const userAnswer = document.getElementById('captcha').value.trim().toLowerCase();
        return userAnswer === this.currentCaptchaAnswer;
    }

    handleSubmit(e) {
        e.preventDefault();

        // Validation du captcha
        if (!this.validateCaptcha()) {
            alert('🔒 Erreur de validation ! La réponse au captcha est incorrecte.');
            this.generateCaptcha();
            document.getElementById('captcha').value = '';
            return;
        }

        // Collecter les données du formulaire
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());

        // Gérer les checkboxes multiples (compétences)
        const competences = formData.getAll('competences[]');
        if (competences.length > 0) {
            data.competences = competences;
        }

        // Ajouter l'année actuelle
        data.annee = 2025;

        // Stocker les données pour la page de confirmation
        localStorage.setItem('nexusFormData', JSON.stringify(data));

        // Redirection vers la page de confirmation
        window.location.href = 'confirmation.html';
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

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    new NexusForm();
});
