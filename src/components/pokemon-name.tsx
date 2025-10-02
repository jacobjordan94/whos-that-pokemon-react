import { formatPokemonName } from "@/lib/pokemon-name-formatter";
const PokemonNameFormatted = ({ children }: { children: string }) => <>{ formatPokemonName(children) }</>
export default PokemonNameFormatted;