import { PokemonSprites } from './PokemonSprites.js';
import { PokemonStats } from './PokemonStat.js';
import { PokemonAbilities } from './PokemonAbility.js';

/**
 * Modèle Pokemon pour structurer les données
 */
export class Pokemon {
    constructor(data, speciesData = null) {
        this.id = data.id;
        this.name = data.name;
        this.height = data.height;
        this.weight = data.weight;
        this.types = data.types.map(t => t.type.name);

        // Utiliser des classes pour les propriétés complexes
        this.abilities = new PokemonAbilities(data.abilities);
        this.stats = new PokemonStats(data.stats);
        this.sprites = new PokemonSprites(data.sprites);

        this.moves = data.moves.map(m => m.move.name).slice(0, 10); // Limiter à 10 mouvements

        // Stocker les noms dans différentes langues si disponibles
        this.localizedNames = {};
        if (speciesData && speciesData.names) {
            speciesData.names.forEach(nameEntry => {
                this.localizedNames[nameEntry.language.name] = nameEntry.name;
            });
        }
    }

    /**
     * Obtient la couleur de type pour le styling
     * @param {string} type - Type du Pokémon
     * @returns {string} Classe Tailwind pour le type
     */
    static getTypeColor(type) {
        const typeColors = {
            normal: 'bg-gray-400',
            fire: 'bg-red-500',
            water: 'bg-blue-500',
            electric: 'bg-yellow-400',
            grass: 'bg-green-500',
            ice: 'bg-blue-200',
            fighting: 'bg-red-700',
            poison: 'bg-purple-500',
            ground: 'bg-yellow-600',
            flying: 'bg-indigo-400',
            psychic: 'bg-pink-500',
            bug: 'bg-green-400',
            rock: 'bg-yellow-700',
            ghost: 'bg-purple-700',
            dragon: 'bg-indigo-600',
            dark: 'bg-gray-700',
            steel: 'bg-gray-500',
            fairy: 'bg-pink-300'
        };
        return typeColors[type] || 'bg-gray-400';
    }

    /**
     * Obtient la couleur de fond basée sur le type principal
     * @returns {string} Classe Tailwind pour le fond
     */
    getBackgroundColor() {
        const typeBackgrounds = {
            normal: 'from-gray-100 to-gray-200',
            fire: 'from-red-100 to-orange-200',
            water: 'from-blue-100 to-cyan-200',
            electric: 'from-yellow-100 to-yellow-200',
            grass: 'from-green-100 to-emerald-200',
            ice: 'from-blue-50 to-cyan-100',
            fighting: 'from-red-200 to-red-300',
            poison: 'from-purple-100 to-purple-200',
            ground: 'from-yellow-200 to-amber-300',
            flying: 'from-indigo-100 to-sky-200',
            psychic: 'from-pink-100 to-pink-200',
            bug: 'from-green-100 to-lime-200',
            rock: 'from-yellow-300 to-stone-400',
            ghost: 'from-purple-200 to-indigo-300',
            dragon: 'from-indigo-200 to-purple-300',
            dark: 'from-gray-300 to-gray-400',
            steel: 'from-gray-200 to-slate-300',
            fairy: 'from-pink-50 to-pink-200'
        };
        return typeBackgrounds[this.types[0]] || 'from-gray-100 to-gray-200';
    }

    /**
     * Formate le nom du Pokémon (première lettre en majuscule)
     * @param {string} lang - Code de langue (optionnel)
     * @returns {string} Nom formaté
     */
    getFormattedName(lang = null) {
        // Si une langue est spécifiée et qu'on a la traduction, l'utiliser
        if (lang && this.localizedNames[lang]) {
            return this.localizedNames[lang];
        }
        // Sinon, retourner le nom par défaut
        return this.name.charAt(0).toUpperCase() + this.name.slice(1);
    }

    /**
     * Définit les noms localisés
     * @param {Object} names - Objet avec les noms par langue
     */
    setLocalizedNames(names) {
        this.localizedNames = names;
    }

    /**
     * Obtient l'ID formaté avec des zéros au début
     * @returns {string} ID formaté (ex: #001)
     */
    getFormattedId() {
        return `#${this.id.toString().padStart(3, '0')}`;
    }

    /**
     * Convertit la hauteur en mètres
     * @returns {string} Hauteur en mètres
     */
    getHeightInMeters() {
        return (this.height / 10).toFixed(1) + ' m';
    }

    /**
     * Convertit le poids en kilogrammes
     * @returns {string} Poids en kilogrammes
     */
    getWeightInKg() {
        return (this.weight / 10).toFixed(1) + ' kg';
    }

    /**
     * Obtient les statistiques totales
     * @returns {number} Total des statistiques de base
     */
    getTotalStats() {
        return this.stats.getTotal();
    }

    /**
     * Vérifie si le Pokémon a une capacité cachée
     * @returns {boolean}
     */
    hasHiddenAbility() {
        return this.abilities.hasHiddenAbility();
    }

    /**
     * Obtient le meilleur sprite pour l'affichage
     * @returns {string}
     */
    getBestSprite() {
        return this.sprites.getBestSprite();
    }
}
