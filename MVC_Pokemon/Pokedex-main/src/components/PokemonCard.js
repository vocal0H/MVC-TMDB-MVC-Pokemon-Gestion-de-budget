import { Pokemon } from '../models/Pokemon.js';

/**
 * Composant pour créer une carte de Pokémon
 */
export class PokemonCard {
    /**
     * Crée un élément de carte pour un Pokémon
     * @param {Pokemon} pokemon - Pokémon à afficher
     * @param {Function} onClick - Fonction à exécuter au clic
     * @param {LanguageService} langService - Service de langue
     * @returns {HTMLElement} Élément de carte
     */
    static create(pokemon, onClick, langService = null) {
        const card = document.createElement('div');
        card.className = `bg-gradient-to-br ${pokemon.getBackgroundColor()} rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden fade-in transform hover:scale-105`;

        const displayName = langService ? pokemon.getFormattedName(langService.getAPILanguageCode()) : pokemon.getFormattedName();

        card.innerHTML = `
            <div class="p-6">
                <!-- En-tête de la carte -->
                <div class="flex justify-between items-start mb-4">
                    <h3 class="text-2xl font-bold text-gray-800">${displayName}</h3>
                    <span class="text-sm font-semibold text-gray-600 bg-white px-3 py-1 rounded-full">${pokemon.getFormattedId()}</span>
                </div>

                <!-- Image du Pokémon -->
                <div class="flex justify-center mb-4 bg-white bg-opacity-50 rounded-xl p-4">
                    <img
                        src="${pokemon.getBestSprite()}"
                        alt="${pokemon.name}"
                        class="w-32 h-32 object-contain"
                        loading="lazy"
                    />
                </div>

                <!-- Types -->
                <div class="flex gap-2 mb-4 flex-wrap">
                    ${pokemon.types.map(type => `
                        <span class="${Pokemon.getTypeColor(type)} text-white px-4 py-1 rounded-full text-sm font-semibold capitalize">
                            ${langService ? langService.t('types.' + type) : type}
                        </span>
                    `).join('')}
                </div>

                <!-- Statistiques rapides -->
                <div class="grid grid-cols-2 gap-3 text-sm">
                    <div class="bg-white bg-opacity-60 rounded-lg p-2">
                        <p class="text-gray-600 text-xs">${langService ? langService.t('height') : 'Taille'}</p>
                        <p class="font-bold text-gray-800">${pokemon.getHeightInMeters()}</p>
                    </div>
                    <div class="bg-white bg-opacity-60 rounded-lg p-2">
                        <p class="text-gray-600 text-xs">${langService ? langService.t('weight') : 'Poids'}</p>
                        <p class="font-bold text-gray-800">${pokemon.getWeightInKg()}</p>
                    </div>
                </div>
            </div>
        `;

        card.addEventListener('click', () => onClick(pokemon));

        return card;
    }
}
