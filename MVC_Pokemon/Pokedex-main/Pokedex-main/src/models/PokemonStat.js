/**
 * Classe pour représenter une statistique de Pokémon
 */
export class PokemonStat {
    constructor(statData) {
        this.name = statData.stat.name;
        this.baseStat = statData.base_stat;
        this.effort = statData.effort;
    }

    /**
     * Calcule le pourcentage de la stat par rapport au maximum possible
     * @param {number} maxStat - Statistique maximale (par défaut 255)
     * @returns {number} Pourcentage
     */
    getPercentage(maxStat = 255) {
        return (this.baseStat / maxStat) * 100;
    }

    /**
     * Obtient le nom formaté de la statistique
     * @returns {string}
     */
    getFormattedName() {
        return this.name.replace('-', ' ').split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    /**
     * Détermine la couleur de la barre de progression selon la valeur
     * @returns {string} Classe CSS pour la couleur
     */
    getColorClass() {
        if (this.baseStat >= 150) return 'bg-green-500';
        if (this.baseStat >= 100) return 'bg-blue-500';
        if (this.baseStat >= 50) return 'bg-yellow-500';
        return 'bg-red-500';
    }

    /**
     * Obtient le rang de la statistique (faible, moyen, élevé, très élevé)
     * @returns {string}
     */
    getRank() {
        if (this.baseStat >= 150) return 'very-high';
        if (this.baseStat >= 100) return 'high';
        if (this.baseStat >= 50) return 'medium';
        return 'low';
    }
}

/**
 * Classe pour gérer toutes les statistiques d'un Pokémon
 */
export class PokemonStats {
    constructor(statsData) {
        this.stats = statsData.map(s => new PokemonStat(s));
    }

    /**
     * Obtient une statistique par son nom
     * @param {string} statName - Nom de la statistique
     * @returns {PokemonStat|null}
     */
    getStat(statName) {
        return this.stats.find(s => s.name === statName) || null;
    }

    /**
     * Calcule le total de toutes les statistiques
     * @returns {number}
     */
    getTotal() {
        return this.stats.reduce((total, stat) => total + stat.baseStat, 0);
    }

    /**
     * Calcule la moyenne des statistiques
     * @returns {number}
     */
    getAverage() {
        return Math.round(this.getTotal() / this.stats.length);
    }

    /**
     * Obtient la statistique la plus élevée
     * @returns {PokemonStat}
     */
    getHighest() {
        return this.stats.reduce((max, stat) =>
            stat.baseStat > max.baseStat ? stat : max
        );
    }

    /**
     * Obtient la statistique la plus basse
     * @returns {PokemonStat}
     */
    getLowest() {
        return this.stats.reduce((min, stat) =>
            stat.baseStat < min.baseStat ? stat : min
        );
    }

    /**
     * Retourne toutes les stats sous forme de tableau
     * @returns {Array<PokemonStat>}
     */
    toArray() {
        return this.stats;
    }

    /**
     * Obtient les stats HP, Attaque et Défense spécifiquement
     * @returns {Object}
     */
    getMainStats() {
        return {
            hp: this.getStat('hp'),
            attack: this.getStat('attack'),
            defense: this.getStat('defense'),
            specialAttack: this.getStat('special-attack'),
            specialDefense: this.getStat('special-defense'),
            speed: this.getStat('speed')
        };
    }
}
