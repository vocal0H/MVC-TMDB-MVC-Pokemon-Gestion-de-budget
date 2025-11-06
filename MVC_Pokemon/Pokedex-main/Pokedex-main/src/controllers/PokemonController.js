import { PokemonService } from '../services/PokemonService.js';
import { LanguageService } from '../services/LanguageService.js';
import { Pokemon } from '../models/Pokemon.js';
import { PokemonCard } from '../components/PokemonCard.js';
import { PokemonModal } from '../components/PokemonModal.js';

/**
 * Contrôleur principal pour gérer la logique de l'application
 */
export class PokemonController {
    constructor() {
        this.service = new PokemonService();
        this.languageService = new LanguageService();
        this.pokemonList = [];
        this.currentOffset = 0;
        this.limit = 20; 
        this.isLoading = false;
        this.currentGeneration = null; // null = tous les Pokémon
        this.allPokemonNames = [];

        // Éléments DOM
        this.gridElement = document.getElementById('pokemonGrid');
        this.loadingElement = document.getElementById('loading');
        this.errorElement = document.getElementById('error');
        this.searchInput = document.getElementById('searchInput');
        this.loadMoreBtn = document.getElementById('loadMoreBtn');

        this.initEventListeners();
    }

    /**
     * Initialise les écouteurs d'événements
     */
    initEventListeners() {
        // Recherche avec debounce
        let searchTimeout;
        this.searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                this.handleSearch(e.target.value);
            }, 300);
        });

        // Bouton charger plus
        this.loadMoreBtn.addEventListener('click', () => {
            this.loadMorePokemon();
        });

        // Boutons de génération
        const genButtons = document.querySelectorAll('.gen-btn');
        genButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const gen = e.currentTarget.getAttribute('data-gen');
                this.filterByGeneration(gen);
                this.updateGenerationButtons(gen);
            });
        });

        // Boutons de langue
        document.getElementById('langFr').addEventListener('click', () => {
            this.changeLanguage('fr');
        });

        document.getElementById('langEn').addEventListener('click', () => {
            this.changeLanguage('en');
        });

        // Fermer le modal en cliquant sur le fond
        document.getElementById('pokemonModal').addEventListener('click', (e) => {
            if (e.target.id === 'pokemonModal') {
                this.closeModal();
            }
        });
    }

    /**
     * Initialise l'application
     */
    async init() {
        await this.loadPokemon();
    }

    /**
     * Charge la liste des Pokémon
     */
    async loadPokemon() {
        if (this.isLoading) return;

        this.showLoading();
        this.hideError();

        try {
            let pokemonData;

            if (this.currentGeneration === null) {
                // Charger tous les Pokémon
                const data = await this.service.getPokemonList(this.limit, this.currentOffset);
                const pokemonPromises = data.results.map(p =>
                    this.service.getPokemonDetails(p.name)
                );
                pokemonData = await Promise.all(pokemonPromises);
                this.currentOffset += this.limit;
            } else {
                // Charger les Pokémon d'une génération spécifique
                const data = await this.service.getPokemonByGeneration(
                    this.currentGeneration,
                    this.limit,
                    this.currentOffset
                );
                pokemonData = data.results;
                this.currentOffset += pokemonData.length;

                // Cacher le bouton "Charger plus" si plus de Pokémon disponibles
                if (!data.hasMore) {
                    this.loadMoreBtn.style.display = 'none';
                } else {
                    this.loadMoreBtn.style.display = 'inline-block';
                }
            }

            // Charger les données d'espèce pour obtenir les noms traduits
            const speciesPromises = pokemonData.map(p =>
                this.service.getPokemonSpecies(p.id).catch(() => null)
            );
            const speciesData = await Promise.all(speciesPromises);

            // Créer les objets Pokemon avec les données d'espèce
            const pokemons = pokemonData.map((p, index) => new Pokemon(p, speciesData[index]));
            this.pokemonList = [...this.pokemonList, ...pokemons];
            this.renderPokemon(pokemons);

        } catch (error) {
            this.showError(this.languageService.t('error'));
            console.error(error);
        } finally {
            this.hideLoading();
        }
    }

    /**
     * Charge plus de Pokémon
     */
    async loadMorePokemon() {
        await this.loadPokemon();
    }

    /**
     * Filtre les Pokémon par génération
     * @param {string} generation - Numéro de génération ou 'all'
     */
    async filterByGeneration(generation) {
        this.pokemonList = [];
        this.currentOffset = 0;
        this.gridElement.innerHTML = '';
        this.searchInput.value = '';

        if (generation === 'all') {
            this.currentGeneration = null;
        } else {
            this.currentGeneration = parseInt(generation);
        }

        this.loadMoreBtn.style.display = 'inline-block';
        await this.loadPokemon();
    }

    /**
     * Met à jour l'apparence des boutons de génération
     * @param {string} activeGen - Génération active
     */
    updateGenerationButtons(activeGen) {
        const genButtons = document.querySelectorAll('.gen-btn');
        genButtons.forEach(btn => {
            const gen = btn.getAttribute('data-gen');
            if (gen === activeGen) {
                btn.className = 'gen-btn px-6 py-2 rounded-full bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 transition-all';
            } else {
                btn.className = 'gen-btn px-6 py-2 rounded-full bg-gray-200 text-gray-700 font-medium shadow-md hover:bg-gray-300 transition-all';
            }
        });
    }

    /**
     * Change la langue de l'application
     * @param {string} lang - Code de langue
     */
    changeLanguage(lang) {
        this.languageService.setLanguage(lang);

        // Recharger l'affichage des cartes avec la nouvelle langue
        this.reRenderCurrentPokemon();

        // Recharger le modal si ouvert
        const modal = document.getElementById('pokemonModal');
        if (!modal.classList.contains('hidden')) {
            this.closeModal();
        }
    }

    /**
     * Gère la recherche de Pokémon
     * @param {string} query - Terme de recherche
     */
    async handleSearch(query) {
        if (!query.trim()) {
            this.gridElement.innerHTML = '';
            this.renderPokemon(this.pokemonList);
            return;
        }

        const filteredPokemon = this.pokemonList.filter(pokemon =>
            pokemon.name.toLowerCase().includes(query.toLowerCase()) ||
            pokemon.id.toString().includes(query)
        );

        // Si aucun résultat dans la liste actuelle, chercher dans l'API
        if (filteredPokemon.length === 0) {
            try {
                this.showLoading();
                const results = await this.service.searchPokemon(query);

                if (results.length > 0) {
                    const pokemonPromises = results.slice(0, 20).map(p =>
                        this.service.getPokemonDetails(p.name)
                    );
                    const pokemonData = await Promise.all(pokemonPromises);

                    // Charger aussi les données d'espèce
                    const speciesPromises = pokemonData.map(p =>
                        this.service.getPokemonSpecies(p.id).catch(() => null)
                    );
                    const speciesData = await Promise.all(speciesPromises);

                    const pokemons = pokemonData.map((p, index) => new Pokemon(p, speciesData[index]));
                    this.gridElement.innerHTML = '';
                    this.renderPokemon(pokemons);
                } else {
                    this.gridElement.innerHTML = `<p class="col-span-full text-center text-gray-500">${this.languageService.t('noResults')}</p>`;
                }
            } catch (error) {
                this.showError(this.languageService.t('searchError'));
            } finally {
                this.hideLoading();
            }
        } else {
            this.gridElement.innerHTML = '';
            this.renderPokemon(filteredPokemon);
        }
    }

    /**
     * Affiche les Pokémon dans la grille
     * @param {Array<Pokemon>} pokemons - Liste de Pokémon à afficher
     */
    renderPokemon(pokemons) {
        pokemons.forEach(pokemon => {
            const card = PokemonCard.create(pokemon, () => this.openModal(pokemon), this.languageService);
            this.gridElement.appendChild(card);
        });
    }

    /**
     * Recharge l'affichage actuel (utile pour le changement de langue)
     */
    reRenderCurrentPokemon() {
        this.gridElement.innerHTML = '';
        this.renderPokemon(this.pokemonList);
    }

    /**
     * Ouvre le modal avec les détails du Pokémon
     * @param {Pokemon} pokemon - Pokémon à afficher
     */
    async openModal(pokemon) {
        const modal = document.getElementById('pokemonModal');
        const modalContent = document.getElementById('modalContent');

        modal.classList.remove('hidden');
        modalContent.innerHTML = '<div class="text-center py-12"><div class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div></div>';

        try {
            // Charger les données d'espèce pour plus d'informations
            const speciesData = await this.service.getPokemonSpecies(pokemon.id);
            const langCode = this.languageService.getAPILanguageCode();

            const description = speciesData.flavor_text_entries
                .find(entry => entry.language.name === langCode)?.flavor_text ||
                speciesData.flavor_text_entries
                .find(entry => entry.language.name === 'en')?.flavor_text ||
                this.languageService.t('noDescription');

            modalContent.innerHTML = PokemonModal.create(pokemon, description, this.languageService);
        } catch (error) {
            console.error('Erreur lors du chargement des détails:', error);
            modalContent.innerHTML = PokemonModal.create(pokemon, this.languageService.t('noDescription'), this.languageService);
        }
    }

    /**
     * Ferme le modal
     */
    closeModal() {
        document.getElementById('pokemonModal').classList.add('hidden');
    }

    /**
     * Affiche le spinner de chargement
     */
    showLoading() {
        this.isLoading = true;
        this.loadingElement.classList.remove('hidden');
    }

    /**
     * Cache le spinner de chargement
     */
    hideLoading() {
        this.isLoading = false;
        this.loadingElement.classList.add('hidden');
    }

    /**
     * Affiche un message d'erreur
     * @param {string} message - Message d'erreur
     */
    showError(message) {
        this.errorElement.textContent = message;
        this.errorElement.classList.remove('hidden');
    }

    /**
     * Cache le message d'erreur
     */
    hideError() {
        this.errorElement.classList.add('hidden');
    }
}
