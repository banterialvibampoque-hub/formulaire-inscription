const form = document.getElementById('admissionForm');
 
/* ── Règles de validation ── */
const rules = [
  {
    id: 'prenom',
    errId: 'err-prenom',
    validate: v => v.trim().length >= 2,
    message: 'Le prénom doit contenir au moins 2 caractères.'
  },
  {
    id: 'nom',
    errId: 'err-nom',
    validate: v => v.trim().length >= 2,
    message: 'Le nom doit contenir au moins 2 caractères.'
  },
  {
    id: 'email',
    errId: 'err-email',
    validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message: 'Veuillez entrer une adresse e-mail valide.'
  },
  {
    id: 'telephone',
    errId: 'err-telephone',
    validate: v => /^[+\d\s\-()]{7,20}$/.test(v.trim()),
    message: 'Numéro de téléphone invalide.'
  },
  {
    id: 'datenaissance',
    errId: 'err-datenaissance',
    validate: v => {
      if (!v) return false;
      const age = (new Date() - new Date(v)) / (1000 * 60 * 60 * 24 * 365.25);
      return age >= 16 && age <= 80;
    },
    message: 'Veuillez entrer une date de naissance valide (min. 16 ans).'
  },
  {
    id: 'nationalite',
    errId: 'err-nationalite',
    validate: v => v.trim().length >= 2,
    message: 'Veuillez indiquer votre nationalité.'
  },
  {
    id: 'pays',
    errId: 'err-pays',
    validate: v => v.trim().length >= 2,
    message: 'Veuillez indiquer votre pays de résidence.'
  },
  {
    id: 'etablissement',
    errId: 'err-etablissement',
    validate: v => v.trim().length >= 3,
    message: 'Veuillez indiquer votre dernier établissement.'
  },
  {
    id: 'diplome',
    errId: 'err-diplome',
    validate: v => v !== '',
    message: 'Veuillez sélectionner un diplôme.'
  },
  {
    id: 'mention',
    errId: 'err-mention',
    validate: v => v !== '',
    message: 'Veuillez sélectionner une mention.'
  },
  {
    id: 'annee',
    errId: 'err-annee',
    validate: v => {
      const n = parseInt(v);
      return !isNaN(n) && n >= 1990 && n <= 2026;
    },
    message: "Année invalide (entre 1990 et 2026)."
  },
  {
    id: 'moyenne',
    errId: 'err-moyenne',
    validate: v => {
      const n = parseFloat(v);
      return !isNaN(n) && n >= 0 && n <= 20;
    },
    message: 'La moyenne doit être entre 0 et 20.'
  },
  {
    id: 'faculte',
    errId: 'err-faculte',
    validate: v => v !== '',
    message: 'Veuillez sélectionner une faculté.'
  },
  {
    id: 'anneeAcademique',
    errId: 'err-anneeAcademique',
    validate: v => v !== '',
    message: "Veuillez choisir l'année académique."
  },
  {
    id: 'motivation',
    errId: 'err-motivation',
    validate: v => v.trim().length >= 30,
    message: 'Votre lettre de motivation doit contenir au moins 30 caractères.'
  }
];
 
/* ── Fonctions utilitaires ── */
function showError(field, errEl, message) {
  field.classList.remove('valid');
  field.classList.add('invalid');
  errEl.textContent = message;
  errEl.classList.add('visible');
}
 
function showSuccess(field, errEl) {
  field.classList.remove('invalid');
  field.classList.add('valid');
  errEl.classList.remove('visible');
}
 
function clearState(field, errEl) {
  field.classList.remove('valid', 'invalid');
  errEl.classList.remove('visible');
}
 
/* ── Validation d'un champ unique ── */
function validateField(rule) {
  const field = document.getElementById(rule.id);
  const errEl = document.getElementById(rule.errId);
  if (!field || !errEl) return true;
 
  const isValid = rule.validate(field.value);
  if (isValid) {
    showSuccess(field, errEl);
  } else {
    showError(field, errEl, rule.message);
  }
  return isValid;
}
 
/* ── Validation du niveau d'études (radio) ── */
function validateLevel() {
  const selected = document.querySelector('input[name="level"]:checked');
  const group    = document.getElementById('levelGroup');
  const errEl    = document.getElementById('err-level');
  if (selected) {
    group.classList.remove('invalid');
    errEl.classList.remove('visible');
    return true;
  } else {
    group.classList.add('invalid');
    errEl.textContent = 'Veuillez sélectionner un niveau d\'études.';
    errEl.classList.add('visible');
    return false;
  }
}
 
/* ── Validation de la case à cocher ── */
function validateConsent() {
  const cb    = document.getElementById('consentement');
  const wrap  = cb.closest('.checkbox-wrap');
  const errEl = document.getElementById('err-consentement');
  if (cb.checked) {
    wrap.classList.remove('invalid');
    errEl.classList.remove('visible');
    return true;
  } else {
    wrap.classList.add('invalid');
    errEl.textContent = 'Vous devez accepter les conditions pour continuer.';
    errEl.classList.add('visible');
    return false;
  }
}
 
/* ── Validation en temps réel (à la saisie) ── */
rules.forEach(rule => {
  const field = document.getElementById(rule.id);
  if (!field) return;
 
  const event = (field.tagName === 'SELECT') ? 'change' : 'input';
 
  field.addEventListener(event, () => {
    if (field.classList.contains('invalid') || field.classList.contains('valid')) {
      validateField(rule);
    }
  });
 
  field.addEventListener('blur', () => {
    if (field.value !== '') validateField(rule);
  });
});
 
/* ── Validation en temps réel pour radio et checkbox ── */
document.querySelectorAll('input[name="level"]').forEach(radio => {
  radio.addEventListener('change', validateLevel);
});
 
document.getElementById('consentement').addEventListener('change', validateConsent);
 
/* ── Soumission du formulaire ── */
form.addEventListener('submit', function(e) {
  e.preventDefault();
 
  let isValid = true;
 
  // Valider tous les champs texte
  rules.forEach(rule => {
    if (!validateField(rule)) isValid = false;
  });
 
  // Valider radio et checkbox
  if (!validateLevel())  isValid = false;
  if (!validateConsent()) isValid = false;
 
  // Si tout est valide
  if (isValid) {
    const btn = form.querySelector('.submit-btn');
    btn.disabled = true;
    btn.innerHTML = `
      <svg viewBox="0 0 18 18" fill="none" width="19" height="19">
        <path d="M9 3a6 6 0 100 12A6 6 0 009 3z" stroke="white" stroke-width="1.6"/>
        <path d="M6 9l2 2 4-4" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Candidature envoyée !
    `;
 
    const successMsg = document.getElementById('successMsg');
    successMsg.classList.add('visible');
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    // Faire défiler jusqu'au premier champ invalide
    const firstInvalid = form.querySelector('.invalid');
    if (firstInvalid) {
      firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstInvalid.focus();
    }
  }
});