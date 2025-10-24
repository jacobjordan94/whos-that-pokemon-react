export type PokemonListResponse = {
    count: number;
    next: string | null;
    previous: string | null;
    results: NamedAPIResource[];
};

// Named resource reference
export type NamedAPIResource = {
    name: string;
    url: string;
};

// Ability types
export type PokemonAbility = {
    ability: NamedAPIResource;
    is_hidden: boolean;
    slot: number;
};

// Sprite types
type SpriteSet = {
    back_default: string | null;
    back_female: string | null;
    back_shiny: string | null;
    back_shiny_female: string | null;
    front_default: string | null;
    front_female: string | null;
    front_shiny: string | null;
    front_shiny_female: string | null;
};

type GenerationISprites = {
    back_default: string | null;
    back_gray: string | null;
    back_transparent: string | null;
    front_default: string | null;
    front_gray: string | null;
    front_transparent: string | null;
};

type GenerationIICrystalSprites = {
    back_default: string | null;
    back_shiny: string | null;
    back_shiny_transparent: string | null;
    back_transparent: string | null;
    front_default: string | null;
    front_shiny: string | null;
    front_shiny_transparent: string | null;
    front_transparent: string | null;
};

type GenerationIISprites = {
    back_default: string | null;
    back_shiny: string | null;
    front_default: string | null;
    front_shiny: string | null;
    front_transparent: string | null;
};

type GenerationIIISprites = {
    back_default: string | null;
    back_shiny: string | null;
    front_default: string | null;
    front_shiny: string | null;
};

type GenerationVIIIconSprites = {
    front_default: string | null;
    front_female: string | null;
};

export type PokemonSprites = {
    back_default: string | null;
    back_female: string | null;
    back_shiny: string | null;
    back_shiny_female: string | null;
    front_default: string | null;
    front_female: string | null;
    front_shiny: string | null;
    front_shiny_female: string | null;
    other?: {
        dream_world?: {
            front_default: string | null;
            front_female: string | null;
        };
        home?: {
            front_default: string | null;
            front_female: string | null;
            front_shiny: string | null;
            front_shiny_female: string | null;
        };
        'official-artwork'?: {
            front_default: string | null;
            front_shiny: string | null;
        };
        showdown?: {
            back_default: string | null;
            back_female: string | null;
            back_shiny: string | null;
            back_shiny_female: string | null;
            front_default: string | null;
            front_female: string | null;
            front_shiny: string | null;
            front_shiny_female: string | null;
        };
    };
    versions?: {
        'generation-i'?: {
            'red-blue'?: GenerationISprites;
            yellow?: GenerationISprites;
        };
        'generation-ii'?: {
            crystal?: GenerationIICrystalSprites;
            gold?: GenerationIISprites;
            silver?: GenerationIISprites;
        };
        'generation-iii'?: {
            emerald?: {
                front_default: string | null;
                front_shiny: string | null;
            };
            'firered-leafgreen'?: GenerationIIISprites;
            'ruby-sapphire'?: GenerationIIISprites;
        };
        'generation-iv'?: {
            'diamond-pearl'?: SpriteSet;
            'heartgold-soulsilver'?: SpriteSet;
            platinum?: SpriteSet;
        };
        'generation-v'?: {
            'black-white'?: SpriteSet & {
                animated?: SpriteSet;
            };
        };
        'generation-vi'?: {
            'omegaruby-alphasapphire'?: {
                front_default: string | null;
                front_female: string | null;
                front_shiny: string | null;
                front_shiny_female: string | null;
            };
            'x-y'?: {
                front_default: string | null;
                front_female: string | null;
                front_shiny: string | null;
                front_shiny_female: string | null;
            };
        };
        'generation-vii'?: {
            icons?: GenerationVIIIconSprites;
            'ultra-sun-ultra-moon'?: {
                front_default: string | null;
                front_female: string | null;
                front_shiny: string | null;
                front_shiny_female: string | null;
            };
        };
        'generation-viii'?: {
            icons?: GenerationVIIIconSprites;
        };
    };
};

// Stat types
export type PokemonStat = {
    base_stat: number;
    effort: number;
    stat: NamedAPIResource;
};

// Type types
export type PokemonType = {
    slot: number;
    type: NamedAPIResource;
};

// Move types
export type PokemonMoveVersion = {
    level_learned_at: number;
    move_learn_method: NamedAPIResource;
    version_group: NamedAPIResource;
};

export type PokemonMove = {
    move: NamedAPIResource;
    version_group_details: PokemonMoveVersion[];
};

// Game index types
export type PokemonGameIndex = {
    game_index: number;
    version: NamedAPIResource;
};

// Held item types
export type PokemonHeldItemVersion = {
    rarity: number;
    version: NamedAPIResource;
};

export type PokemonHeldItem = {
    item: NamedAPIResource;
    version_details: PokemonHeldItemVersion[];
};

// Cries types
export type PokemonCries = {
    latest: string;
    legacy: string;
};

// Main Pokemon type
export type Pokemon = {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    is_default: boolean;
    order: number;
    weight: number;
    abilities: PokemonAbility[];
    forms: NamedAPIResource[];
    game_indices: PokemonGameIndex[];
    held_items: PokemonHeldItem[];
    location_area_encounters: string;
    moves: PokemonMove[];
    species: NamedAPIResource;
    sprites: PokemonSprites;
    cries: PokemonCries;
    stats: PokemonStat[];
    types: PokemonType[];
    past_abilities: any[];
    past_types: any[];
};
