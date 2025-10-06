// Thibault Le Sergent - B3

const calendrierMatchs = [
  {
    id: 'LFL_KC_SLY',
    jeu: 'League of Legends',
    competition: 'LFL',
    equipeA: 'Karmine Corp',
    equipeB: 'Solary',
    probabiliteA: 0.65, // 65% de chance pour KC
    statut: 'À venir'
  },
  {
    id: 'VCT_VIT_M8',
    jeu: 'Valorant',
    competition: 'VCT EMEA',
    equipeA: 'Team Vitality',
    equipeB: 'Mandatory',
    probabiliteA: 0.55, // 55% de chance pour Vitality
    statut: 'À venir'
  },
  {
    id: 'LFL_GO_BDS',
    jeu: 'League of Legends',
    competition: 'LFL',
    equipeA: 'Gentle Mates',
    equipeB: 'BDS Academy',
    probabiliteA: 0.48, // 48% de chance pour M8, donc BDS est favori
    statut: 'À venir'
  },
  {
    id: 'LFL_KC_M8',
    jeu: 'Valorant',
    competition: 'VCT EMEA',
    equipeA: 'Karmine Corp',
    equipeB: 'Mandatory',
    probabiliteA: 0.52,
    statut: 'À venir'
  }
];

// Partie 1

class Match {
  constructor({ id, jeu, competition, equipeA, equipeB, probabiliteA, statut }) {
    this.id = id;
    this.jeu = jeu;
    this.competition = competition;
    this.equipeA = equipeA;
    this.equipeB = equipeB;
    this.probabiliteA = probabiliteA;
    this.statut = statut;
  }

  getFavori() {
    return this.probabiliteA > 0.5 ? this.equipeA : this.equipeB;
  }
}

// Partie 2

class Plateforme {
  constructor(nom) {
    this.nom = nom;
    this.matchs = [];
  }
  chargerMatchs(matchsACcharger) {
    matchsACcharger.forEach(obj => this.matchs.push(new Match(obj)));
  }
  afficherCalendrier() {
    console.log(`\n=== Calendrier (${this.nom}) ===`);
    this.matchs.forEach(m => {
      console.log(`[${m.competition}] ${m.equipeA} vs. ${m.equipeB} - Jeu: ${m.jeu}`);
    });
  }
}

// Partie 3

Plateforme.prototype.getMatchsParJeu = function(jeu) {
  return this.matchs.filter(m => m.jeu.toLowerCase() === String(jeu).toLowerCase());
};

Plateforme.prototype.getMatchsRisques = function() {
  return this.matchs.filter(m => m.probabiliteA >= 0.45 && m.probabiliteA <= 0.55);
};

Plateforme.prototype.getMatchById = function(id) {
  return this.matchs.find(m => m.id === id);
};

//Partie 4

const esportVision = new Plateforme('Esport Vision');

esportVision.chargerMatchs(calendrierMatchs);

esportVision.afficherCalendrier();

console.log('\n=== Matchs par jeu: Valorant ===');
console.log(esportVision.getMatchsParJeu('Valorant'));

console.log('\n=== Matchs “serrés” (probaA ∈ [0.45, 0.55]) ===');
console.log(esportVision.getMatchsRisques());

console.log('\n=== Recherche par ID: "VCT_VIT_M8" ===');
console.log(esportVision.getMatchById('VCT_VIT_M8'));