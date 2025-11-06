/**
 * Service pour gérer les appels à l'API PokeAPI
 */


export class PokemonService {
    constructor() {
        this.baseUrl = 'https://pokeapi.co/api/v2';
        this.cache = new Map();

        // Définition des générations avec leurs plages d'IDs
        this.generations = {
            1: { start: 1, end: 151, name: 'Kanto' },
            2: { start: 152, end: 251, name: 'Johto' },
            3: { start: 252, end: 386, name: 'Hoenn' },
            4: { start: 387, end: 493, name: 'Sinnoh' },
            5: { start: 494, end: 649, name: 'Unova' },
            6: { start: 650, end: 721, name: 'Kalos' },
            7: { start: 722, end: 809, name: 'Alola' },
            8: { start: 810, end: 905, name: 'Galar' }
        };
    }

    /**
     * Récupère une liste de Pokémon avec pagination
     * @param {number} limit - Nombre de Pokémon à récupérer
     * @param {number} offset - Offset pour la pagination
     * @returns {Promise<Object>} Liste de Pokémon
     */
    async getPokemonList(limit = 20, offset = 0) {
        const cacheKey = `list_${limit}_${offset}`;

        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        try {
            const response = await fetch(`${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            this.cache.set(cacheKey, data);
            return data;
        } catch (error) {
            console.error('Erreur lors de la récupération de la liste des Pokémon:', error);
            throw error;
        }
    }

    /**
     * Récupère les détails d'un Pokémon spécifique
     * @param {string|number} idOrName - ID ou nom du Pokémon
     * @returns {Promise<Object>} Détails du Pokémon
     */
    async getPokemonDetails(idOrName) {
        const cacheKey = `pokemon_${idOrName}`;

        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey); 
        }

        try {
            const response = await fetch(`${this.baseUrl}/pokemon/${idOrName}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            this.cache.set(cacheKey, data);
            return data;
        } catch (error) {
            console.error(`Erreur lors de la récupération du Pokémon ${idOrName}:`, error);
            throw error;
        }
    }

    /**
     * Récupère les informations d'espèce d'un Pokémon
     * @param {string|number} idOrName - ID ou nom du Pokémon
     * @returns {Promise<Object>} Informations d'espèce
     */
    async getPokemonSpecies(idOrName) {
        const cacheKey = `species_${idOrName}`;

        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        try {
            const response = await fetch(`${this.baseUrl}/pokemon-species/${idOrName}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            this.cache.set(cacheKey, data);
            return data;
        } catch (error) {
            console.error(`Erreur lors de la récupération de l'espèce ${idOrName}:`, error);
            throw error;
        }
    }

    /**
     * Récupère les détails complets d'un Pokémon (incluant espèce)
     * @param {string|number} idOrName - ID ou nom du Pokémon
     * @returns {Promise<Object>} Détails complets
     */
    async getFullPokemonData(idOrName) {
        try {
            const [pokemon, species] = await Promise.all([
                this.getPokemonDetails(idOrName),
                this.getPokemonSpecies(idOrName)
            ]);

            return {
                pokemon,
                species
            };
        } catch (error) {
            console.error(`Erreur lors de la récupération des données complètes de ${idOrName}:`, error);
            throw error;
        }
    }

    /**
     * Recherche des Pokémon par nom
     * @param {string} query - Terme de recherche
     * @returns {Promise<Array>} Liste de Pokémon correspondants
     */
    async searchPokemon(query) {
        try {
            // Pour la recherche, on récupère une liste plus large
            const data = await this.getPokemonList(1000, 0);
            const searchTerm = query.toLowerCase();

            return data.results.filter(pokemon =>
                pokemon.name.toLowerCase().includes(searchTerm)
            );
        } catch (error) {
            console.error('Erreur lors de la recherche:', error);
            throw error;
        }
    }

    /**
     * Récupère les Pokémon d'une génération spécifique
     * @param {number} generation - Numéro de génération (1-8)
     * @param {number} limit - Nombre de Pokémon à récupérer par page
     * @param {number} offset - Offset dans la génération
     * @returns {Promise<Object>} Liste de Pokémon de la génération
     */
    async getPokemonByGeneration(generation, limit = 20, offset = 0) {
        const gen = this.generations[generation];
        if (!gen) {
            throw new Error(`Génération ${generation} invalide`);
        }

        const cacheKey = `gen_${generation}_${limit}_${offset}`;
        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        try {
            // Calculer les IDs à récupérer
            const startId = gen.start + offset;
            const endId = Math.min(startId + limit - 1, gen.end);
            const count = endId - startId + 1;

            if (startId > gen.end) {
                return { results: [], count: 0, hasMore: false };
            }

            // Récupérer les Pokémon de cette plage
            const pokemonPromises = [];
            for (let id = startId; id <= endId; id++) {
                pokemonPromises.push(this.getPokemonDetails(id));
            }

            const results = await Promise.all(pokemonPromises);
            const totalInGen = gen.end - gen.start + 1;
            const hasMore = (offset + count) < totalInGen;

            const data = {
                results: results,
                count: totalInGen,
                hasMore: hasMore
            };

            this.cache.set(cacheKey, data);
            return data;
        } catch (error) {
            console.error(`Erreur lors de la récupération de la génération ${generation}:`, error);
            throw error;
        }
    }

    /**
     * Obtient les informations sur toutes les générations
     * @returns {Object} Informations sur les générations
     */
    getGenerationsInfo() {
        return this.generations;
    }

    /**
     * Obtient le numéro de génération d'un Pokémon à partir de son ID
     * @param {number} pokemonId - ID du Pokémon
     * @returns {number|null} Numéro de génération
     */
    getGenerationByPokemonId(pokemonId) {
        for (const [gen, info] of Object.entries(this.generations)) {
            if (pokemonId >= info.start && pokemonId <= info.end) {
                return parseInt(gen);
            }
        }
        return null;
    }

    /**
     * Vide le cache
     */
    clearCache() {
        this.cache.clear();
    }
}
