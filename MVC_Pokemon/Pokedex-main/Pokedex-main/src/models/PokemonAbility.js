/**
 * Classe pour représenter une capacité de Pokémon
 */
export class PokemonAbility {
    constructor(abilityData) {
        this.name = abilityData.ability.name;
        this.isHidden = abilityData.is_hidden;
        this.slot = abilityData.slot;
        this.url = abilityData.ability.url;
    }

    /**
     * Obtient le nom formaté de la capacité
     * @returns {string}
     */
    getFormattedName() {
        return this.name.split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    /**
     * Vérifie si c'est une capacité cachée
     * @returns {boolean}
     */
    isHiddenAbility() {
        return this.isHidden;
    }

    /**
     * Obtient la classe CSS pour le style
     * @returns {string}
     */
    getStyleClass() {
        return this.isHidden
            ? 'bg-purple-100 text-purple-800 border-2 border-purple-400'
            : 'bg-blue-100 text-blue-800';
    }

    /**
     * Obtient le label de la capacité avec indication si cachée
     * @param {string} hiddenText - Texte pour "cachée" (dépend de la langue)
     * @returns {string}
     */
    getLabel(hiddenText = 'Hidden') {
        return this.isHidden
            ? `${this.getFormattedName()} (${hiddenText})`
            : this.getFormattedName();
    }
}

/**
 * Classe pour gérer toutes les capacités d'un Pokémon
 */
export class PokemonAbilities {
    constructor(abilitiesData) {
        this.abilities = abilitiesData.map(a => new PokemonAbility(a));
    }

    /**
     * Obtient toutes les capacités normales (non cachées)
     * @returns {Array<PokemonAbility>}
     */
    getNormalAbilities() {
        return this.abilities.filter(a => !a.isHidden);
    }

    /**
     * Obtient la capacité cachée si elle existe
     * @returns {PokemonAbility|null}
     */
    getHiddenAbility() {
        return this.abilities.find(a => a.isHidden) || null;
    }

    /**
     * Compte le nombre total de capacités
     * @returns {number}
     */
    count() {
        return this.abilities.length;
    }

    /**
     * Vérifie si le Pokémon a une capacité cachée
     * @returns {boolean}
     */
    hasHiddenAbility() {
        return this.abilities.some(a => a.isHidden);
    }

    /**
     * Retourne toutes les capacités sous forme de tableau
     * @returns {Array<PokemonAbility>}
     */
    toArray() {
        return this.abilities;
    }

    /**
     * Obtient une capacité par son nom
     * @param {string} abilityName - Nom de la capacité
     * @returns {PokemonAbility|null}
     */
    getAbility(abilityName) {
        return this.abilities.find(a => a.name === abilityName) || null;
    }
}
