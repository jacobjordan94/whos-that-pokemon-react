type PokemonId = { children: string | number };
export const PokemonId = ({ children }: PokemonId) => {
    children = String(children);
    // Deoxys attack form and above - id: 10001
    if(children.length === 5) return '#' + children;
    // Everyone else
    const arr = new Array(5).fill('0');
    arr[0] = '#';

    for(let i = children.length, j = arr.length; i >= 0; i--, j--) {
        arr[j] = children[i];
    }

    return arr.join('');
}; 