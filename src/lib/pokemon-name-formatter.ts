/**
 * Formats a Pokemon name from the API format to a human-readable format.
 *
 * Examples:
 * - "pikachu" → "Pikachu"
 * - "nidoran-f" → "Nidoran (Female)"
 * - "pikachu-gmax" → "Pikachu (Gigantamax Form)"
 * - "mr-mime" → "Mr. Mime"
 * - "ho-oh" → "Ho-Oh"
 */
export function formatPokemonName(apiName: string): string {
  if (!apiName) return '';

  // Pokemon where the dash is part of the actual name (not a variant)
  const compoundNames = new Set([
    'mr-mime', 'mime-jr', 'mr-rime', 'ho-oh', 'porygon-z', 'type-null',
    // Tapu Pokemon
    'tapu-koko', 'tapu-lele', 'tapu-bulu', 'tapu-fini',
    // Jangmo-o line (dash is part of the name)
    'jangmo-o', 'hakamo-o', 'kommo-o',
    // Paradox Pokemon (compound names)
    'great-tusk', 'scream-tail', 'brute-bonnet', 'flutter-mane', 'slither-wing',
    'sandy-shocks', 'iron-treads', 'iron-bundle', 'iron-hands', 'iron-jugulis',
    'iron-moth', 'iron-thorns', 'iron-valiant', 'iron-leaves', 'iron-boulder',
    'iron-crown', 'roaring-moon', 'walking-wake', 'gouging-fire', 'raging-bolt',
    // Legendary Treasures
    'wo-chien', 'chien-pao', 'ting-lu', 'chi-yu'
  ]);

  // Suffix mappings for variant forms
  const suffixMappings: Record<string, string> = {
    // Gender
    'f': 'Female',
    'm': 'Male',
    'male': 'Male',
    'female': 'Female',

    // Mega/Gmax forms
    'mega': 'Mega',
    'mega-x': 'Mega X',
    'mega-y': 'Mega Y',
    'gmax': 'Gigantamax Form',
    'primal': 'Primal',

    // Regional variants
    'alola': 'Alolan Form',
    'galar': 'Galarian Form',
    'hisui': 'Hisuian Form',
    'paldea': 'Paldean Form',

    // Special forms
    'totem': 'Totem',
    'incarnate': 'Incarnate Forme',
    'therian': 'Therian Forme',
    'origin': 'Origin Forme',
    'altered': 'Altered Forme',
    'sky': 'Sky Forme',
    'land': 'Land Forme',

    // Deoxys forms
    'normal': 'Normal Forme',
    'attack': 'Attack Forme',
    'defense': 'Defense Forme',
    'speed': 'Speed Forme',

    // Rotom forms
    'heat': 'Heat',
    'wash': 'Wash',
    'frost': 'Frost',
    'fan': 'Fan',
    'mow': 'Mow',

    // Castform
    'sunny': 'Sunny',
    'rainy': 'Rainy',
    'snowy': 'Snowy',

    // Wormadam
    'plant': 'Plant Cloak',
    'sandy': 'Sandy Cloak',
    'trash': 'Trash Cloak',

    // Kyurem
    'black': 'Black',
    'white': 'White',

    // Keldeo
    'ordinary': 'Ordinary Form',
    'resolute': 'Resolute Form',

    // Meloetta
    'aria': 'Aria Forme',
    'pirouette': 'Pirouette Forme',

    // Aegislash
    'shield': 'Shield Forme',
    'blade': 'Blade Forme',

    // Zygarde
    '10': '10% Forme',
    '50': '50% Forme',
    'complete': 'Complete Forme',
    '10-power-construct': '10% Forme (Power Construct)',
    '50-power-construct': '50% Forme (Power Construct)',

    // Hoopa
    'confined': 'Confined',
    'unbound': 'Unbound',

    // Oricorio
    'baile': 'Baile Style',
    'pom-pom': 'Pom-Pom Style',
    'pau': "Pa'u Style",
    'sensu': 'Sensu Style',

    // Lycanroc
    'midday': 'Midday Form',
    'midnight': 'Midnight Form',

    // Wishiwashi
    'solo': 'Solo Form',
    'school': 'School Form',

    // Minior
    'red-meteor': 'Red Meteor',
    'orange-meteor': 'Orange Meteor',
    'yellow-meteor': 'Yellow Meteor',
    'green-meteor': 'Green Meteor',
    'blue-meteor': 'Blue Meteor',
    'indigo-meteor': 'Indigo Meteor',
    'violet-meteor': 'Violet Meteor',
    'red': 'Red Core',
    'orange': 'Orange Core',
    'yellow': 'Yellow Core',
    'green': 'Green Core',
    'blue': 'Blue Core',
    'indigo': 'Indigo Core',
    'violet': 'Violet Core',

    // Necrozma / Lycanroc (shared suffix)
    'dusk': 'Dusk',
    'dawn': 'Dawn Wings',
    'ultra': 'Ultra',

    // Toxtricity
    'amped': 'Amped Form',
    'low-key': 'Low Key Form',
    'amped-gmax': 'Gigantamax Amped Form',
    'low-key-gmax': 'Gigantamax Low Key Form',

    // Eiscue / Calyrex (shared suffix)
    'ice': 'Ice',
    'noice': 'Noice Face',

    // Morpeko
    'full-belly': 'Full Belly Mode',
    'hangry': 'Hangry Mode',

    // Zacian/Zamazenta
    'crowned': 'Crowned',

    // Calyrex
    'shadow': 'Shadow Rider',

    // Urshifu
    'single-strike': 'Single Strike Style',
    'rapid-strike': 'Rapid Strike Style',
    'single-strike-gmax': 'Gigantamax Single Strike',
    'rapid-strike-gmax': 'Gigantamax Rapid Strike',

    // Basculin
    'red-striped': 'Red-Striped Form',
    'blue-striped': 'Blue-Striped Form',
    'white-striped': 'White-Striped Form',

    // Darmanitan
    'standard': 'Standard Mode',
    'zen': 'Zen Mode',
    'galar-standard': 'Galarian Standard Mode',
    'galar-zen': 'Galarian Zen Mode',

    // Pumpkaboo/Gourgeist
    'small': 'Small Size',
    'average': 'Average Size',
    'large': 'Large Size',
    'super': 'Super Size',

    // Mimikyu
    'disguised': 'Disguised',
    'busted': 'Busted',
    'totem-disguised': 'Totem Disguised',
    'totem-busted': 'Totem Busted',

    // Pikachu variants
    'original-cap': 'Original Cap',
    'hoenn-cap': 'Hoenn Cap',
    'sinnoh-cap': 'Sinnoh Cap',
    'unova-cap': 'Unova Cap',
    'kalos-cap': 'Kalos Cap',
    'alola-cap': 'Alola Cap',
    'partner-cap': 'Partner Cap',
    'world-cap': 'World Cap',
    'rock-star': 'Rock Star',
    'belle': 'Belle',
    'pop-star': 'Pop Star',
    'phd': 'Ph.D.',
    'libre': 'Libre',
    'cosplay': 'Cosplay',
    'starter': 'Starter',

    // Greninja
    'battle-bond': 'Battle Bond',
    'ash': 'Ash-Greninja',

    // Eternatus
    'eternamax': 'Eternamax',

    // Zarude
    'dada': 'Dada',

    // Squawkabilly
    'green-plumage': 'Green Plumage',
    'blue-plumage': 'Blue Plumage',
    'yellow-plumage': 'Yellow Plumage',
    'white-plumage': 'White Plumage',

    // Tauros Paldea
    'paldea-combat-breed': 'Paldean Combat Breed',
    'paldea-blaze-breed': 'Paldean Blaze Breed',
    'paldea-aqua-breed': 'Paldean Aqua Breed',

    // Maushold
    'family-of-three': 'Family of Three',
    'family-of-four': 'Family of Four',

    // Dudunsparce
    'two-segment': 'Two-Segment Form',
    'three-segment': 'Three-Segment Form',

    // Palafin
    'zero': 'Zero Form',
    'hero': 'Hero Form',

    // Tatsugiri
    'curly': 'Curly Form',
    'droopy': 'Droopy Form',
    'stretchy': 'Stretchy Form',

    // Gimmighoul
    'roaming': 'Roaming Form',

    // Koraidon
    'limited-build': 'Limited Build',
    'sprinting-build': 'Sprinting Build',
    'swimming-build': 'Swimming Build',
    'gliding-build': 'Gliding Build',

    // Miraidon
    'low-power-mode': 'Low Power Mode',
    'drive-mode': 'Drive Mode',
    'aquatic-mode': 'Aquatic Mode',
    'glide-mode': 'Glide Mode',

    // Ogerpon
    'wellspring-mask': 'Wellspring Mask',
    'hearthflame-mask': 'Hearthflame Mask',
    'cornerstone-mask': 'Cornerstone Mask',

    // Terapagos
    'terastal': 'Terastal Form',

    // Ursaluna
    'bloodmoon': 'Bloodmoon',

    // Other
    'eternal': 'Eternal Flower',
    'own-tempo': 'Own Tempo',
  };

  // Check if this is a compound name (dash is part of the actual name)
  if (compoundNames.has(apiName.toLowerCase())) {
    // Special formatting for specific compound names
    const specialFormatting: Record<string, string> = {
      'mr-mime': 'Mr. Mime',
      'mime-jr': 'Mime Jr.',
      'mr-rime': 'Mr. Rime',
      'ho-oh': 'Ho-Oh',
      'porygon-z': 'Porygon-Z',
      'type-null': 'Type: Null',
      'jangmo-o': 'Jangmo-o',
      'hakamo-o': 'Hakamo-o',
      'kommo-o': 'Kommo-o',
    };

    if (specialFormatting[apiName.toLowerCase()]) {
      return specialFormatting[apiName.toLowerCase()];
    }

    // Default: capitalize each word and join with space
    return apiName
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  // Check if name contains a dash (variant form)
  if (apiName.includes('-')) {
    const parts = apiName.split('-');
    const baseName = parts[0];
    const suffix = parts.slice(1).join('-');

    const formattedBase = baseName.charAt(0).toUpperCase() + baseName.slice(1);
    const formattedSuffix = suffixMappings[suffix] ||
      suffix.split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

    return `${formattedBase} (${formattedSuffix})`;
  }

  // No dash - just capitalize first letter
  return apiName.charAt(0).toUpperCase() + apiName.slice(1);
}
