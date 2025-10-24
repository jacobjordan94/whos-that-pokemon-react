import type { PokemonSprites } from '@/types/Pokemon';

export type SpriteVariant =
  // Base sprites
  | 'default'
  | 'shiny'
  | 'back'
  | 'back-shiny'
  // Other variants
  | 'official-artwork'
  | 'official-artwork-shiny'
  | 'home'
  | 'home-shiny'
  | 'dream-world'
  | 'showdown'
  | 'showdown-shiny'
  | 'showdown-back'
  | 'showdown-back-shiny'
  // Generation I
  | 'red-blue'
  | 'red-blue-back'
  | 'red-blue-gray'
  | 'red-blue-back-gray'
  | 'red-blue-transparent'
  | 'red-blue-back-transparent'
  | 'yellow'
  | 'yellow-back'
  | 'yellow-gray'
  | 'yellow-back-gray'
  | 'yellow-transparent'
  | 'yellow-back-transparent'
  // Generation II
  | 'crystal'
  | 'crystal-shiny'
  | 'crystal-back'
  | 'crystal-back-shiny'
  | 'crystal-transparent'
  | 'crystal-back-transparent'
  | 'crystal-shiny-transparent'
  | 'crystal-back-shiny-transparent'
  | 'gold'
  | 'gold-shiny'
  | 'gold-back'
  | 'gold-back-shiny'
  | 'gold-transparent'
  | 'silver'
  | 'silver-shiny'
  | 'silver-back'
  | 'silver-back-shiny'
  | 'silver-transparent'
  // Generation III
  | 'emerald'
  | 'emerald-shiny'
  | 'firered-leafgreen'
  | 'firered-leafgreen-shiny'
  | 'firered-leafgreen-back'
  | 'firered-leafgreen-back-shiny'
  | 'ruby-sapphire'
  | 'ruby-sapphire-shiny'
  | 'ruby-sapphire-back'
  | 'ruby-sapphire-back-shiny'
  // Generation IV
  | 'diamond-pearl'
  | 'diamond-pearl-shiny'
  | 'diamond-pearl-back'
  | 'diamond-pearl-back-shiny'
  | 'heartgold-soulsilver'
  | 'heartgold-soulsilver-shiny'
  | 'heartgold-soulsilver-back'
  | 'heartgold-soulsilver-back-shiny'
  | 'platinum'
  | 'platinum-shiny'
  | 'platinum-back'
  | 'platinum-back-shiny'
  // Generation V
  | 'black-white'
  | 'black-white-shiny'
  | 'black-white-back'
  | 'black-white-back-shiny'
  | 'black-white-animated'
  | 'black-white-animated-shiny'
  | 'black-white-animated-back'
  | 'black-white-animated-back-shiny'
  // Generation VI
  | 'x-y'
  | 'x-y-shiny'
  | 'omegaruby-alphasapphire'
  | 'omegaruby-alphasapphire-shiny'
  // Generation VII
  | 'ultra-sun-ultra-moon'
  | 'ultra-sun-ultra-moon-shiny'
  | 'gen7-icon'
  // Generation VIII
  | 'gen8-icon';

export function getSpriteUrl(
  sprites: PokemonSprites,
  variant: SpriteVariant = 'default',
  gender: 'default' | 'female' = 'default'
): string | null {
  const isFemale = gender === 'female';

  switch (variant) {
    // Base sprites
    case 'default':
      return isFemale ? sprites.front_female : sprites.front_default;
    case 'shiny':
      return isFemale ? sprites.front_shiny_female : sprites.front_shiny;
    case 'back':
      return isFemale ? sprites.back_female : sprites.back_default;
    case 'back-shiny':
      return isFemale ? sprites.back_shiny_female : sprites.back_shiny;

    // Other variants
    case 'official-artwork':
      return sprites.other?.['official-artwork']?.front_default ?? null;
    case 'official-artwork-shiny':
      return sprites.other?.['official-artwork']?.front_shiny ?? null;
    case 'home':
      return (isFemale ? sprites.other?.home?.front_female : sprites.other?.home?.front_default) ?? null;
    case 'home-shiny':
      return (isFemale ? sprites.other?.home?.front_shiny_female : sprites.other?.home?.front_shiny) ?? null;
    case 'dream-world':
      return (isFemale ? sprites.other?.dream_world?.front_female : sprites.other?.dream_world?.front_default) ?? null;
    case 'showdown':
      return (isFemale ? sprites.other?.showdown?.front_female : sprites.other?.showdown?.front_default) ?? null;
    case 'showdown-shiny':
      return (isFemale ? sprites.other?.showdown?.front_shiny_female : sprites.other?.showdown?.front_shiny) ?? null;
    case 'showdown-back':
      return (isFemale ? sprites.other?.showdown?.back_female : sprites.other?.showdown?.back_default) ?? null;
    case 'showdown-back-shiny':
      return (isFemale ? sprites.other?.showdown?.back_shiny_female : sprites.other?.showdown?.back_shiny) ?? null;

    // Generation I - Red/Blue
    case 'red-blue':
      return sprites.versions?.['generation-i']?.['red-blue']?.front_default ?? null;
    case 'red-blue-back':
      return sprites.versions?.['generation-i']?.['red-blue']?.back_default ?? null;
    case 'red-blue-gray':
      return sprites.versions?.['generation-i']?.['red-blue']?.front_gray ?? null;
    case 'red-blue-back-gray':
      return sprites.versions?.['generation-i']?.['red-blue']?.back_gray ?? null;
    case 'red-blue-transparent':
      return sprites.versions?.['generation-i']?.['red-blue']?.front_transparent ?? null;
    case 'red-blue-back-transparent':
      return sprites.versions?.['generation-i']?.['red-blue']?.back_transparent ?? null;

    // Generation I - Yellow
    case 'yellow':
      return sprites.versions?.['generation-i']?.yellow?.front_default ?? null;
    case 'yellow-back':
      return sprites.versions?.['generation-i']?.yellow?.back_default ?? null;
    case 'yellow-gray':
      return sprites.versions?.['generation-i']?.yellow?.front_gray ?? null;
    case 'yellow-back-gray':
      return sprites.versions?.['generation-i']?.yellow?.back_gray ?? null;
    case 'yellow-transparent':
      return sprites.versions?.['generation-i']?.yellow?.front_transparent ?? null;
    case 'yellow-back-transparent':
      return sprites.versions?.['generation-i']?.yellow?.back_transparent ?? null;

    // Generation II - Crystal
    case 'crystal':
      return sprites.versions?.['generation-ii']?.crystal?.front_default ?? null;
    case 'crystal-shiny':
      return sprites.versions?.['generation-ii']?.crystal?.front_shiny ?? null;
    case 'crystal-back':
      return sprites.versions?.['generation-ii']?.crystal?.back_default ?? null;
    case 'crystal-back-shiny':
      return sprites.versions?.['generation-ii']?.crystal?.back_shiny ?? null;
    case 'crystal-transparent':
      return sprites.versions?.['generation-ii']?.crystal?.front_transparent ?? null;
    case 'crystal-back-transparent':
      return sprites.versions?.['generation-ii']?.crystal?.back_transparent ?? null;
    case 'crystal-shiny-transparent':
      return sprites.versions?.['generation-ii']?.crystal?.front_shiny_transparent ?? null;
    case 'crystal-back-shiny-transparent':
      return sprites.versions?.['generation-ii']?.crystal?.back_shiny_transparent ?? null;

    // Generation II - Gold
    case 'gold':
      return sprites.versions?.['generation-ii']?.gold?.front_default ?? null;
    case 'gold-shiny':
      return sprites.versions?.['generation-ii']?.gold?.front_shiny ?? null;
    case 'gold-back':
      return sprites.versions?.['generation-ii']?.gold?.back_default ?? null;
    case 'gold-back-shiny':
      return sprites.versions?.['generation-ii']?.gold?.back_shiny ?? null;
    case 'gold-transparent':
      return sprites.versions?.['generation-ii']?.gold?.front_transparent ?? null;

    // Generation II - Silver
    case 'silver':
      return sprites.versions?.['generation-ii']?.silver?.front_default ?? null;
    case 'silver-shiny':
      return sprites.versions?.['generation-ii']?.silver?.front_shiny ?? null;
    case 'silver-back':
      return sprites.versions?.['generation-ii']?.silver?.back_default ?? null;
    case 'silver-back-shiny':
      return sprites.versions?.['generation-ii']?.silver?.back_shiny ?? null;
    case 'silver-transparent':
      return sprites.versions?.['generation-ii']?.silver?.front_transparent ?? null;

    // Generation III - Emerald
    case 'emerald':
      return sprites.versions?.['generation-iii']?.emerald?.front_default ?? null;
    case 'emerald-shiny':
      return sprites.versions?.['generation-iii']?.emerald?.front_shiny ?? null;

    // Generation III - FireRed/LeafGreen
    case 'firered-leafgreen':
      return sprites.versions?.['generation-iii']?.['firered-leafgreen']?.front_default ?? null;
    case 'firered-leafgreen-shiny':
      return sprites.versions?.['generation-iii']?.['firered-leafgreen']?.front_shiny ?? null;
    case 'firered-leafgreen-back':
      return sprites.versions?.['generation-iii']?.['firered-leafgreen']?.back_default ?? null;
    case 'firered-leafgreen-back-shiny':
      return sprites.versions?.['generation-iii']?.['firered-leafgreen']?.back_shiny ?? null;

    // Generation III - Ruby/Sapphire
    case 'ruby-sapphire':
      return sprites.versions?.['generation-iii']?.['ruby-sapphire']?.front_default ?? null;
    case 'ruby-sapphire-shiny':
      return sprites.versions?.['generation-iii']?.['ruby-sapphire']?.front_shiny ?? null;
    case 'ruby-sapphire-back':
      return sprites.versions?.['generation-iii']?.['ruby-sapphire']?.back_default ?? null;
    case 'ruby-sapphire-back-shiny':
      return sprites.versions?.['generation-iii']?.['ruby-sapphire']?.back_shiny ?? null;

    // Generation IV - Diamond/Pearl
    case 'diamond-pearl':
      return (isFemale ? sprites.versions?.['generation-iv']?.['diamond-pearl']?.front_female : sprites.versions?.['generation-iv']?.['diamond-pearl']?.front_default) ?? null;
    case 'diamond-pearl-shiny':
      return (isFemale ? sprites.versions?.['generation-iv']?.['diamond-pearl']?.front_shiny_female : sprites.versions?.['generation-iv']?.['diamond-pearl']?.front_shiny) ?? null;
    case 'diamond-pearl-back':
      return (isFemale ? sprites.versions?.['generation-iv']?.['diamond-pearl']?.back_female : sprites.versions?.['generation-iv']?.['diamond-pearl']?.back_default) ?? null;
    case 'diamond-pearl-back-shiny':
      return (isFemale ? sprites.versions?.['generation-iv']?.['diamond-pearl']?.back_shiny_female : sprites.versions?.['generation-iv']?.['diamond-pearl']?.back_shiny) ?? null;

    // Generation IV - HeartGold/SoulSilver
    case 'heartgold-soulsilver':
      return (isFemale ? sprites.versions?.['generation-iv']?.['heartgold-soulsilver']?.front_female : sprites.versions?.['generation-iv']?.['heartgold-soulsilver']?.front_default) ?? null;
    case 'heartgold-soulsilver-shiny':
      return (isFemale ? sprites.versions?.['generation-iv']?.['heartgold-soulsilver']?.front_shiny_female : sprites.versions?.['generation-iv']?.['heartgold-soulsilver']?.front_shiny) ?? null;
    case 'heartgold-soulsilver-back':
      return (isFemale ? sprites.versions?.['generation-iv']?.['heartgold-soulsilver']?.back_female : sprites.versions?.['generation-iv']?.['heartgold-soulsilver']?.back_default) ?? null;
    case 'heartgold-soulsilver-back-shiny':
      return (isFemale ? sprites.versions?.['generation-iv']?.['heartgold-soulsilver']?.back_shiny_female : sprites.versions?.['generation-iv']?.['heartgold-soulsilver']?.back_shiny) ?? null;

    // Generation IV - Platinum
    case 'platinum':
      return (isFemale ? sprites.versions?.['generation-iv']?.platinum?.front_female : sprites.versions?.['generation-iv']?.platinum?.front_default) ?? null;
    case 'platinum-shiny':
      return (isFemale ? sprites.versions?.['generation-iv']?.platinum?.front_shiny_female : sprites.versions?.['generation-iv']?.platinum?.front_shiny) ?? null;
    case 'platinum-back':
      return (isFemale ? sprites.versions?.['generation-iv']?.platinum?.back_female : sprites.versions?.['generation-iv']?.platinum?.back_default) ?? null;
    case 'platinum-back-shiny':
      return (isFemale ? sprites.versions?.['generation-iv']?.platinum?.back_shiny_female : sprites.versions?.['generation-iv']?.platinum?.back_shiny) ?? null;

    // Generation V - Black/White
    case 'black-white':
      return (isFemale ? sprites.versions?.['generation-v']?.['black-white']?.front_female : sprites.versions?.['generation-v']?.['black-white']?.front_default) ?? null;
    case 'black-white-shiny':
      return (isFemale ? sprites.versions?.['generation-v']?.['black-white']?.front_shiny_female : sprites.versions?.['generation-v']?.['black-white']?.front_shiny) ?? null;
    case 'black-white-back':
      return (isFemale ? sprites.versions?.['generation-v']?.['black-white']?.back_female : sprites.versions?.['generation-v']?.['black-white']?.back_default) ?? null;
    case 'black-white-back-shiny':
      return (isFemale ? sprites.versions?.['generation-v']?.['black-white']?.back_shiny_female : sprites.versions?.['generation-v']?.['black-white']?.back_shiny) ?? null;
    case 'black-white-animated':
      return (isFemale ? sprites.versions?.['generation-v']?.['black-white']?.animated?.front_female : sprites.versions?.['generation-v']?.['black-white']?.animated?.front_default) ?? null;
    case 'black-white-animated-shiny':
      return (isFemale ? sprites.versions?.['generation-v']?.['black-white']?.animated?.front_shiny_female : sprites.versions?.['generation-v']?.['black-white']?.animated?.front_shiny) ?? null;
    case 'black-white-animated-back':
      return (isFemale ? sprites.versions?.['generation-v']?.['black-white']?.animated?.back_female : sprites.versions?.['generation-v']?.['black-white']?.animated?.back_default) ?? null;
    case 'black-white-animated-back-shiny':
      return (isFemale ? sprites.versions?.['generation-v']?.['black-white']?.animated?.back_shiny_female : sprites.versions?.['generation-v']?.['black-white']?.animated?.back_shiny) ?? null;

    // Generation VI - X/Y
    case 'x-y':
      return (isFemale ? sprites.versions?.['generation-vi']?.['x-y']?.front_female : sprites.versions?.['generation-vi']?.['x-y']?.front_default) ?? null;
    case 'x-y-shiny':
      return (isFemale ? sprites.versions?.['generation-vi']?.['x-y']?.front_shiny_female : sprites.versions?.['generation-vi']?.['x-y']?.front_shiny) ?? null;

    // Generation VI - OmegaRuby/AlphaSapphire
    case 'omegaruby-alphasapphire':
      return (isFemale ? sprites.versions?.['generation-vi']?.['omegaruby-alphasapphire']?.front_female : sprites.versions?.['generation-vi']?.['omegaruby-alphasapphire']?.front_default) ?? null;
    case 'omegaruby-alphasapphire-shiny':
      return (isFemale ? sprites.versions?.['generation-vi']?.['omegaruby-alphasapphire']?.front_shiny_female : sprites.versions?.['generation-vi']?.['omegaruby-alphasapphire']?.front_shiny) ?? null;

    // Generation VII
    case 'ultra-sun-ultra-moon':
      return (isFemale ? sprites.versions?.['generation-vii']?.['ultra-sun-ultra-moon']?.front_female : sprites.versions?.['generation-vii']?.['ultra-sun-ultra-moon']?.front_default) ?? null;
    case 'ultra-sun-ultra-moon-shiny':
      return (isFemale ? sprites.versions?.['generation-vii']?.['ultra-sun-ultra-moon']?.front_shiny_female : sprites.versions?.['generation-vii']?.['ultra-sun-ultra-moon']?.front_shiny) ?? null;
    case 'gen7-icon':
      return (isFemale ? sprites.versions?.['generation-vii']?.icons?.front_female : sprites.versions?.['generation-vii']?.icons?.front_default) ?? null;

    // Generation VIII
    case 'gen8-icon':
      return (isFemale ? sprites.versions?.['generation-viii']?.icons?.front_female : sprites.versions?.['generation-viii']?.icons?.front_default) ?? null;

    default:
      return sprites.front_default;
  }
}
