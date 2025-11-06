/**
 * Classe pour gérer les sprites d'un Pokémon
 */
export class PokemonSprites {
    constructor(spritesData) {
        this.default = spritesData.front_default;
        this.shiny = spritesData.front_shiny;
        this.official = spritesData.other?.['official-artwork']?.front_default;
        this.animated = spritesData.versions?.['generation-v']?.['black-white']?.animated?.front_default;
        this.backDefault = spritesData.back_default;
        this.backShiny = spritesData.back_shiny;
    }

    /**
     * Obtient le meilleur sprite disponible pour l'affichage principal
     * @returns {string} URL du sprite
     */
    getBestSprite() {
        return this.official || this.default;
    }

    /**
     * Vérifie si le Pokémon a un sprite shiny
     * @returns {boolean}
     */
    hasShiny() {
        return this.shiny !== null;
    }

    /**
     * Vérifie si le Pokémon a un sprite animé
     * @returns {boolean}
     */
    hasAnimated() {
        return this.animated !== null;
    }

    /**
     * Obtient tous les sprites disponibles sous forme de tableau
     * @returns {Array<Object>} Liste des sprites avec leur type
     */
    getAllSprites() {
        const sprites = [];

        if (this.default) {
            sprites.push({ type: 'default', url: this.default, label: 'Normal' });
        }
        if (this.shiny) {
            sprites.push({ type: 'shiny', url: this.shiny, label: 'Shiny' });
        }
        if (this.animated) {
            sprites.push({ type: 'animated', url: this.animated, label: 'Animated' });
        }

        return sprites;
    }
}
