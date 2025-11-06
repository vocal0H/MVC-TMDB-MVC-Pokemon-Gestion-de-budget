import { Pokemon } from '../models/Pokemon.js';

/**
 * Composant pour créer le contenu du modal de détails d'un Pokémon
 */
export class PokemonModal {
    /**
     * Crée le contenu HTML du modal pour un Pokémon
     * @param {Pokemon} pokemon - Pokémon à afficher
     * @param {string} description - Description du Pokémon
     * @param {LanguageService} langService - Service de langue
     * @returns {string} HTML du modal
     */
    static create(pokemon, description, langService) {
        const displayName = langService ? pokemon.getFormattedName(langService.getAPILanguageCode()) : pokemon.getFormattedName();

        return `
            <div class="relative">
                <!-- Bouton de fermeture -->
                <button
                    onclick="document.getElementById('pokemonModal').classList.add('hidden')"
                    class="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10"
                >
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>

                <!-- En-tête coloré -->
                <div class="bg-gradient-to-br ${pokemon.getBackgroundColor()} p-8 rounded-t-2xl">
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <h2 class="text-4xl font-bold text-gray-800 mb-2">${displayName}</h2>
                            <div class="flex gap-2">
                                ${pokemon.types.map(type => `
                                    <span class="${Pokemon.getTypeColor(type)} text-white px-4 py-2 rounded-full text-sm font-semibold capitalize">
                                        ${langService ? langService.t('types.' + type) : type}
                                    </span>
                                `).join('')}
                            </div>
                        </div>
                        <span class="text-2xl font-bold text-gray-700 bg-white px-4 py-2 rounded-full">
                            ${pokemon.getFormattedId()}
                        </span>
                    </div>

                    <!-- Image grande -->
                    <div class="flex justify-center bg-white bg-opacity-50 rounded-xl p-6">
                        <img
                            src="${pokemon.getBestSprite()}"
                            alt="${pokemon.name}"
                            class="w-48 h-48 object-contain"
                        />
                    </div>
                </div>

                <!-- Contenu détaillé -->
                <div class="p-8 space-y-6">
                    <!-- Description -->
                    <div>
                        <h3 class="text-xl font-bold text-gray-800 mb-2">${langService ? langService.t('description') : 'Description'}</h3>
                        <p class="text-gray-600 leading-relaxed">${description.replace(/\f/g, ' ')}</p>
                    </div>

                    <!-- Informations physiques -->
                    <div>
                        <h3 class="text-xl font-bold text-gray-800 mb-3">${langService ? langService.t('information') : 'Informations'}</h3>
                        <div class="grid grid-cols-2 gap-4">
                            <div class="bg-gray-50 rounded-lg p-4">
                                <p class="text-gray-600 text-sm mb-1">${langService ? langService.t('height') : 'Taille'}</p>
                                <p class="text-2xl font-bold text-gray-800">${pokemon.getHeightInMeters()}</p>
                            </div>
                            <div class="bg-gray-50 rounded-lg p-4">
                                <p class="text-gray-600 text-sm mb-1">${langService ? langService.t('weight') : 'Poids'}</p>
                                <p class="text-2xl font-bold text-gray-800">${pokemon.getWeightInKg()}</p>
                            </div>
                        </div>
                    </div>

                    <!-- Statistiques -->
                    <div>
                        <h3 class="text-xl font-bold text-gray-800 mb-3">${langService ? langService.t('stats') : 'Statistiques'}</h3>
                        <div class="space-y-3">
                            ${pokemon.stats.toArray().map(stat => {
                                const percentage = stat.getPercentage();
                                const statName = langService ? langService.t('statNames.' + stat.name) : stat.name.replace('-', ' ');
                                return `
                                    <div>
                                        <div class="flex justify-between mb-1">
                                            <span class="text-sm font-medium text-gray-700 capitalize">${statName}</span>
                                            <span class="text-sm font-bold text-gray-800">${stat.baseStat}</span>
                                        </div>
                                        <div class="w-full bg-gray-200 rounded-full h-3">
                                            <div
                                                class="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                                                style="width: ${percentage}%"
                                            ></div>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                            <div class="border-t pt-3 mt-3">
                                <div class="flex justify-between">
                                    <span class="text-sm font-bold text-gray-700">${langService ? langService.t('total') : 'Total'}</span>
                                    <span class="text-sm font-bold text-gray-800">${pokemon.getTotalStats()}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Capacités -->
                    <div>
                        <h3 class="text-xl font-bold text-gray-800 mb-3">${langService ? langService.t('abilities') : 'Capacités'}</h3>
                        <div class="flex flex-wrap gap-2">
                            ${pokemon.abilities.toArray().map(ability => `
                                <span class="${ability.getStyleClass()} px-4 py-2 rounded-full text-sm capitalize">
                                    ${ability.getLabel(langService ? langService.t('hidden') : 'Cachée')}
                                </span>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Attaques principales -->
                    <div>
                        <h3 class="text-xl font-bold text-gray-800 mb-3">${langService ? langService.t('moves') : 'Quelques attaques'}</h3>
                        <div class="grid grid-cols-2 gap-2">
                            ${pokemon.moves.map(move => `
                                <span class="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm capitalize">
                                    ${move.replace('-', ' ')}
                                </span>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Sprites alternatifs -->
                    <div>
                        <h3 class="text-xl font-bold text-gray-800 mb-3">${langService ? langService.t('versions') : 'Versions'}</h3>
                        <div class="flex gap-4 justify-center">
                            ${pokemon.sprites.getAllSprites().map(sprite => `
                                <div class="bg-gray-50 rounded-lg p-4">
                                    <p class="text-xs text-gray-600 mb-2 text-center">
                                        ${langService ? langService.t(sprite.type) : sprite.label}
                                    </p>
                                    <img src="${sprite.url}" alt="${sprite.label}" class="w-24 h-24">
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}
