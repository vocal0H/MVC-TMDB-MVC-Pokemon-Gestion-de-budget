/**
 * Service de gestion des langues
 */
export class LanguageService {
    constructor() {
        this.currentLanguage = 'fr';
        this.translations = {
            fr: {
                all: 'Tous',
                loadMore: 'Charger plus',
                search: 'Rechercher un Pokémon...',
                loading: 'Chargement des Pokémon...',
                generations: 'Générations',
                description: 'Description',
                information: 'Informations',
                height: 'Taille',
                weight: 'Poids',
                stats: 'Statistiques',
                total: 'Total',
                abilities: 'Capacités',
                hidden: 'Cachée',
                moves: 'Quelques attaques',
                versions: 'Versions',
                normal: 'Normal',
                shiny: 'Shiny',
                animated: 'Animé',
                noDescription: 'Aucune description disponible',
                error: 'Erreur lors du chargement des Pokémon. Veuillez réessayer.',
                searchError: 'Erreur lors de la recherche',
                noResults: 'Aucun Pokémon trouvé',
                // Types de Pokémon
                types: {
                    normal: 'Normal',
                    fire: 'Feu',
                    water: 'Eau',
                    electric: 'Électrique',
                    grass: 'Plante',
                    ice: 'Glace',
                    fighting: 'Combat',
                    poison: 'Poison',
                    ground: 'Sol',
                    flying: 'Vol',
                    psychic: 'Psy',
                    bug: 'Insecte',
                    rock: 'Roche',
                    ghost: 'Spectre',
                    dragon: 'Dragon',
                    dark: 'Ténèbres',
                    steel: 'Acier',
                    fairy: 'Fée'
                },
                // Stats
                statNames: {
                    hp: 'PV',
                    attack: 'Attaque',
                    defense: 'Défense',
                    'special-attack': 'Att. Spé.',
                    'special-defense': 'Déf. Spé.',
                    speed: 'Vitesse'
                }
            },
            en: {
                all: 'All',
                loadMore: 'Load More',
                search: 'Search Pokémon...',
                loading: 'Loading Pokémon...',
                generations: 'Generations',
                description: 'Description',
                information: 'Information',
                height: 'Height',
                weight: 'Weight',
                stats: 'Stats',
                total: 'Total',
                abilities: 'Abilities',
                hidden: 'Hidden',
                moves: 'Some Moves',
                versions: 'Versions',
                normal: 'Normal',
                shiny: 'Shiny',
                animated: 'Animated',
                noDescription: 'No description available',
                error: 'Error loading Pokémon. Please try again.',
                searchError: 'Error during search',
                noResults: 'No Pokémon found',
                // Pokémon types
                types: {
                    normal: 'Normal',
                    fire: 'Fire',
                    water: 'Water',
                    electric: 'Electric',
                    grass: 'Grass',
                    ice: 'Ice',
                    fighting: 'Fighting',
                    poison: 'Poison',
                    ground: 'Ground',
                    flying: 'Flying',
                    psychic: 'Psychic',
                    bug: 'Bug',
                    rock: 'Rock',
                    ghost: 'Ghost',
                    dragon: 'Dragon',
                    dark: 'Dark',
                    steel: 'Steel',
                    fairy: 'Fairy'
                },
                // Stats
                statNames: {
                    hp: 'HP',
                    attack: 'Attack',
                    defense: 'Defense',
                    'special-attack': 'Sp. Atk',
                    'special-defense': 'Sp. Def',
                    speed: 'Speed'
                }
            }
        };
    }

    /**
     * Change la langue active
     * @param {string} lang - Code de langue ('fr' ou 'en')
     */
    setLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLanguage = lang;
            this.updateUI();
        }
    }

    /**
     * Obtient la langue actuelle
     * @returns {string} Code de langue
     */
    getLanguage() {
        return this.currentLanguage;
    }

    /**
     * Obtient une traduction
     * @param {string} key - Clé de traduction
     * @returns {string} Texte traduit
     */
    t(key) {
        const keys = key.split('.');
        let value = this.translations[this.currentLanguage];

        for (const k of keys) {
            if (value && typeof value === 'object') {
                value = value[k];
            } else {
                return key;
            }
        }

        return value || key;
    }

    /**
     * Met à jour tous les éléments avec l'attribut data-i18n
     */
    updateUI() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.textContent = this.t(key);
        });

        // Mettre à jour le placeholder de recherche
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.placeholder = this.t('search');
        }

        // Mettre à jour le texte de chargement
        const loadingText = document.querySelector('#loading p');
        if (loadingText) {
            loadingText.textContent = this.t('loading');
        }

        // Mettre à jour le titre des générations
        const generationTitle = document.getElementById('generationTitle');
        if (generationTitle) {
            generationTitle.textContent = this.t('generations');
        }

        // Mettre à jour les boutons de langue
        this.updateLanguageButtons();
    }

    /**
     * Met à jour l'apparence des boutons de langue
     */
    updateLanguageButtons() {
        const langFr = document.getElementById('langFr');
        const langEn = document.getElementById('langEn');

        if (langFr && langEn) {
            if (this.currentLanguage === 'fr') {
                langFr.className = 'px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all';
                langEn.className = 'px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition-all';
            } else {
                langFr.className = 'px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition-all';
                langEn.className = 'px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all';
            }
        }
    }

    /**
     * Obtient le code de langue pour l'API PokeAPI
     * @returns {string} Code de langue pour l'API
     */
    getAPILanguageCode() {
        return this.currentLanguage === 'fr' ? 'fr' : 'en';
    }
}
