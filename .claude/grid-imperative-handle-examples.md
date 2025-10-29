# Grid Layout Imperative Handle - Usage Examples

The `PokedexGridLayout` component now supports imperative handles via React refs, allowing parent components to programmatically control navigation without simulating button presses.

## API Reference

### GridLayoutHandle

```typescript
export type GridLayoutHandle = {
    scrollToIndex: (index: number) => void;
    scrollToPage: (page: number) => void;
    getCurrentIndex: () => number;
    reset: () => void;
};
```

### Methods

#### `scrollToIndex(index: number)`
Scrolls to a specific item by its absolute index in the children array.
- Automatically calculates and navigates to the correct page
- Updates row/column position within the page
- Index is clamped to valid range [0, totalItems - 1]
- Triggers `setCurrent` callback if provided

#### `scrollToPage(page: number)`
Navigates to a specific page number.
- Resets cursor to top-left position (row 0, col 0) of the target page
- Page number is clamped to valid range [1, totalPages]
- Triggers `setCurrent` callback with first item index on that page

#### `getCurrentIndex()`
Returns the current absolute index of the selected item.
- Calculates based on current page, row, and column
- Useful for saving/restoring navigation state

#### `reset()`
Resets navigation to initial state.
- Sets page to 1
- Sets row and column to 0
- Triggers `setCurrent` callback with index 0

---

## Usage Examples

### Example 1: Search & Jump to Pokemon

```typescript
import PokedexGridLayout, { type GridLayoutHandle } from '@/pages/pokedex/layouts/grid';
import { useRef, useState } from 'react';

function PokemonSearchPage({ pokeList }) {
    const gridRef = useRef<GridLayoutHandle>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = () => {
        const index = pokeList.results.findIndex(
            p => p.name.toLowerCase() === searchQuery.toLowerCase()
        );

        if (index !== -1) {
            gridRef.current?.scrollToIndex(index);
        } else {
            alert('Pokemon not found!');
        }
    };

    return (
        <>
            <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter Pokemon name..."
            />
            <button onClick={handleSearch}>Search</button>

            <PokedexGridLayout ref={gridRef} rows={3} cols={4}>
                {pokeList.results.map(pokemon => (
                    <PokemonCard key={pokemon.name} pokemon={pokemon} />
                ))}
            </PokedexGridLayout>
        </>
    );
}
```

### Example 2: Random Pokemon Button

```typescript
function RandomPokemonFeature({ pokeList }) {
    const gridRef = useRef<GridLayoutHandle>(null);

    const handleRandomPokemon = () => {
        const randomIndex = Math.floor(Math.random() * pokeList.results.length);
        gridRef.current?.scrollToIndex(randomIndex);
    };

    return (
        <>
            <button onClick={handleRandomPokemon}>
                🎲 Random Pokemon
            </button>

            <PokedexGridLayout ref={gridRef} rows={2} cols={2}>
                {pokeList.results.map(pokemon => (
                    <PokemonCard key={pokemon.name} pokemon={pokemon} />
                ))}
            </PokedexGridLayout>
        </>
    );
}
```

### Example 3: Jump to Pokemon by ID

```typescript
function PokemonByIdJumper({ pokeList }) {
    const gridRef = useRef<GridLayoutHandle>(null);
    const [pokemonId, setPokemonId] = useState('');

    const handleJumpToId = () => {
        const id = parseInt(pokemonId);
        if (id >= 1 && id <= pokeList.results.length) {
            // Convert 1-based ID to 0-based index
            gridRef.current?.scrollToIndex(id - 1);
        }
    };

    return (
        <>
            <input
                type="number"
                value={pokemonId}
                onChange={(e) => setPokemonId(e.target.value)}
                placeholder="Pokemon ID (1-151)"
            />
            <button onClick={handleJumpToId}>Go to ID</button>

            <PokedexGridLayout ref={gridRef} rows={3} cols={3}>
                {pokeList.results.map(pokemon => (
                    <PokemonCard key={pokemon.name} pokemon={pokemon} />
                ))}
            </PokedexGridLayout>
        </>
    );
}
```

### Example 4: Bookmarks / Favorites

```typescript
function FavoritePokemon({ pokeList }) {
    const gridRef = useRef<GridLayoutHandle>(null);
    const [bookmarks, setBookmarks] = useState<number[]>([]);

    const addCurrentToBookmarks = () => {
        const currentIndex = gridRef.current?.getCurrentIndex();
        if (currentIndex !== undefined && !bookmarks.includes(currentIndex)) {
            setBookmarks([...bookmarks, currentIndex]);
        }
    };

    const jumpToBookmark = (index: number) => {
        gridRef.current?.scrollToIndex(index);
    };

    return (
        <>
            <button onClick={addCurrentToBookmarks}>
                ⭐ Bookmark Current
            </button>

            <div className="bookmarks">
                {bookmarks.map(index => (
                    <button
                        key={index}
                        onClick={() => jumpToBookmark(index)}
                    >
                        {pokeList.results[index].name}
                    </button>
                ))}
            </div>

            <PokedexGridLayout ref={gridRef} rows={2} cols={3}>
                {pokeList.results.map(pokemon => (
                    <PokemonCard key={pokemon.name} pokemon={pokemon} />
                ))}
            </PokedexGridLayout>
        </>
    );
}
```

### Example 5: Save/Restore Navigation State

```typescript
function PersistentGridNavigation({ pokeList }) {
    const gridRef = useRef<GridLayoutHandle>(null);

    // Save state when unmounting or navigating away
    useEffect(() => {
        return () => {
            const currentIndex = gridRef.current?.getCurrentIndex();
            if (currentIndex !== undefined) {
                localStorage.setItem('lastViewedPokemon', currentIndex.toString());
            }
        };
    }, []);

    // Restore state on mount
    useEffect(() => {
        const savedIndex = localStorage.getItem('lastViewedPokemon');
        if (savedIndex) {
            gridRef.current?.scrollToIndex(parseInt(savedIndex));
        }
    }, []);

    return (
        <PokedexGridLayout ref={gridRef} rows={3} cols={4}>
            {pokeList.results.map(pokemon => (
                <PokemonCard key={pokemon.name} pokemon={pokemon} />
            ))}
        </PokedexGridLayout>
    );
}
```

### Example 6: Keyboard Shortcuts (Ctrl+G "Go to")

```typescript
function GridWithKeyboardShortcuts({ pokeList }) {
    const gridRef = useRef<GridLayoutHandle>(null);
    const [showGoToDialog, setShowGoToDialog] = useState(false);
    const [goToInput, setGoToInput] = useState('');

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Ctrl+G or Cmd+G to open "Go to" dialog
            if ((e.ctrlKey || e.metaKey) && e.key === 'g') {
                e.preventDefault();
                setShowGoToDialog(true);
            }
            // Ctrl+H or Cmd+H to go home (reset)
            if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
                e.preventDefault();
                gridRef.current?.reset();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const handleGoTo = () => {
        const id = parseInt(goToInput);
        if (id >= 1 && id <= pokeList.results.length) {
            gridRef.current?.scrollToIndex(id - 1);
            setShowGoToDialog(false);
            setGoToInput('');
        }
    };

    return (
        <>
            {showGoToDialog && (
                <div className="go-to-dialog">
                    <input
                        type="number"
                        value={goToInput}
                        onChange={(e) => setGoToInput(e.target.value)}
                        placeholder="Enter Pokemon ID..."
                        autoFocus
                    />
                    <button onClick={handleGoTo}>Go</button>
                    <button onClick={() => setShowGoToDialog(false)}>Cancel</button>
                </div>
            )}

            <PokedexGridLayout ref={gridRef} rows={3} cols={3}>
                {pokeList.results.map(pokemon => (
                    <PokemonCard key={pokemon.name} pokemon={pokemon} />
                ))}
            </PokedexGridLayout>
        </>
    );
}
```

### Example 7: Page Navigation Controls

```typescript
function GridWithPageControls({ pokeList }) {
    const gridRef = useRef<GridLayoutHandle>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(pokeList.results.length / 12); // Assuming 3x4 grid

    const goToPage = (page: number) => {
        gridRef.current?.scrollToPage(page);
        setCurrentPage(page);
    };

    return (
        <>
            <div className="page-controls">
                <button
                    onClick={() => goToPage(1)}
                    disabled={currentPage === 1}
                >
                    First
                </button>
                <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    Previous
                </button>

                <span>Page {currentPage} of {totalPages}</span>

                <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    Next
                </button>
                <button
                    onClick={() => goToPage(totalPages)}
                    disabled={currentPage === totalPages}
                >
                    Last
                </button>
            </div>

            <PokedexGridLayout
                ref={gridRef}
                rows={3}
                cols={4}
                setCurrent={(index) => {
                    // Update current page based on selection
                    const page = Math.floor(index / 12) + 1;
                    setCurrentPage(page);
                }}
            >
                {pokeList.results.map(pokemon => (
                    <PokemonCard key={pokemon.name} pokemon={pokemon} />
                ))}
            </PokedexGridLayout>
        </>
    );
}
```

---

## Important Notes

### Non-Breaking Change
- Existing components using `PokedexGridLayout` continue to work without any changes
- The ref parameter is optional - components work exactly as before if no ref is provided
- Button-based navigation (via handler stack) remains fully functional

### Combining with Button Controls
- Imperative methods and button controls work together seamlessly
- Calling `scrollToIndex()` updates the same state that button presses would
- Both approaches trigger the `setCurrent` callback if provided

### When to Use Imperative Handles

✅ **Good use cases:**
- Search and jump to specific items
- Random selection features
- Bookmarks/favorites systems
- Keyboard shortcuts for power users
- Saving/restoring navigation state
- External page controls
- Tutorial/walkthrough flows

❌ **Not recommended for:**
- Normal user navigation (use buttons/controls)
- State management (use props/context)
- Every navigation action (prefer handler stack for consistency)

### TypeScript Usage

Always import the type for proper type safety:

```typescript
import PokedexGridLayout, { type GridLayoutHandle } from '@/pages/pokedex/layouts/grid';

const gridRef = useRef<GridLayoutHandle>(null);
```
