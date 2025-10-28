# Pokedex Controls System - Developer Guide

## Overview

The Pokedex Controls system provides a flexible, stack-based approach to managing button input handlers in your Pokedex application. It enables components to register handlers for directional buttons (up, down, left, right) and action buttons (a, b, start, select), with automatic context switching for nested menus and overlays.

## Table of Contents

- [Core Concepts](#core-concepts)
- [API Reference](#api-reference)
- [Usage Patterns](#usage-patterns)
- [Advanced Techniques](#advanced-techniques)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

---

## Core Concepts

### Handler Stack

The control system uses a **stack-based architecture** where:
- The handler at the **top of the stack** receives all button input
- When a component mounts and registers a handler, it's pushed onto the stack
- When a component unmounts, its handler is automatically removed
- This enables natural "context switching" for nested UIs

### Button Types

```typescript
type PokedexButton = 'up' | 'down' | 'left' | 'right' | 'a' | 'b' | 'start' | 'select';
```

### Handler Function

```typescript
type PokedexButtonHandler = (button: PokedexButton) => void;
```

---

## API Reference

### `usePokedexButtons()`

Hook to access the controls context. Must be used within a `PokedexButtonProvider`.

```typescript
const {
  onPokedexButton,
  registerHandler,
  pushHandler,
  popHandler,
  focusHandler,
  unfocusHandler
} = usePokedexButtons();
```

### Methods

#### `registerHandler(handler: PokedexButtonHandler) => () => void`

Replaces the entire handler stack with a single handler. Use for page-level navigation.

**Returns:** Cleanup function to remove the handler.

**Example:**
```typescript
useEffect(() => {
  const cleanup = registerHandler(button => {
    switch(button) {
      case 'up': navigateUp(); break;
      case 'down': navigateDown(); break;
      case 'a': select(); break;
      case 'b': goBack(); break;
    }
  });
  return cleanup;
}, [dependencies]);
```

#### `pushHandler(handler: PokedexButtonHandler, id?: string) => () => void`

Adds a handler to the top of the stack without removing existing handlers.

**Parameters:**
- `handler`: The button handler function
- `id` (optional): Unique identifier for the handler (enables focus management)

**Returns:** Cleanup function to remove the handler.

**Example:**
```typescript
useEffect(() => {
  const cleanup = pushHandler(button => {
    // Submenu handler logic
  }, 'submenu-1');
  return cleanup;
}, []);
```

#### `popHandler() => void`

Manually removes the top handler from the stack.

**Example:**
```typescript
const handleClose = () => {
  popHandler();
  // Handler automatically removed
};
```

#### `focusHandler(id: string) => void`

Temporarily moves a handler to the top of the stack while preserving its original position.

**Parameters:**
- `id`: The ID of the handler to focus

**Example:**
```typescript
focusHandler('submenu-handler');
// Submenu handler now receives input
```

#### `unfocusHandler(id: string) => void`

Returns a focused handler to its original position in the stack.

**Parameters:**
- `id`: The ID of the handler to unfocus

**Example:**
```typescript
unfocusHandler('submenu-handler');
// Handler returns to original position, previous handler now active
```

#### `onPokedexButton(button: PokedexButton) => void`

Triggers button input. Typically called by input system, not components.

---

## Usage Patterns

### Pattern 1: Simple Page Navigation

Use `registerHandler` for straightforward page-level controls.

```typescript
export default function PokedexListPage() {
  const { registerHandler } = usePokedexButtons();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const cleanup = registerHandler(button => {
      switch(button) {
        case 'up':
          setSelectedIndex(prev => Math.max(0, prev - 1));
          break;
        case 'down':
          setSelectedIndex(prev => Math.min(items.length - 1, prev + 1));
          break;
        case 'a':
          selectItem(selectedIndex);
          break;
        case 'b':
          navigate('..');
          break;
      }
    });
    return cleanup;
  }, [registerHandler, selectedIndex, items.length, navigate]);

  return <div>{/* page content */}</div>;
}
```

### Pattern 2: Nested Menus with Automatic Context Switching

Use `pushHandler` for overlays/modals that should override parent controls.

```typescript
export default function PageWithModal() {
  const { registerHandler } = usePokedexButtons();
  const [showModal, setShowModal] = useState(false);

  // Parent handler
  useEffect(() => {
    const cleanup = registerHandler(button => {
      if (button === 'a') setShowModal(true);
      if (button === 'b') navigate('..');
    });
    return cleanup;
  }, [registerHandler]);

  return (
    <div>
      {/* page content */}
      {showModal && <Modal onClose={() => setShowModal(false)} />}
    </div>
  );
}

function Modal({ onClose }: { onClose: () => void }) {
  const { pushHandler } = usePokedexButtons();
  const [selectedOption, setSelectedOption] = useState(0);

  // Modal handler - automatically pushed on mount
  useEffect(() => {
    const cleanup = pushHandler(button => {
      switch(button) {
        case 'up':
          setSelectedOption(prev => Math.max(0, prev - 1));
          break;
        case 'down':
          setSelectedOption(prev => prev + 1);
          break;
        case 'a':
          confirmSelection();
          break;
        case 'b':
          onClose(); // Modal unmounts, parent handler automatically restored
          break;
      }
    });
    return cleanup;
  }, [pushHandler, selectedOption, onClose]);

  return <div>{/* modal content */}</div>;
}
```

### Pattern 3: Persistent Submenu with Focus Management

Use `focusHandler`/`unfocusHandler` for UI elements that stay mounted but need to toggle control.

```typescript
export default function PageWithSidebar() {
  const { pushHandler, focusHandler, unfocusHandler } = usePokedexButtons();
  const [sidebarFocused, setSidebarFocused] = useState(false);

  // Main content handler
  useEffect(() => {
    const cleanup = pushHandler(button => {
      switch(button) {
        case 'left':
        case 'right':
          // Navigate main content
          break;
        case 'start':
          // Toggle sidebar focus
          setSidebarFocused(true);
          focusHandler('sidebar');
          break;
      }
    }, 'main-content');
    return cleanup;
  }, [pushHandler, focusHandler]);

  // Sidebar handler (always mounted)
  useEffect(() => {
    const cleanup = pushHandler(button => {
      switch(button) {
        case 'up':
        case 'down':
          // Navigate sidebar
          break;
        case 'b':
          // Return focus to main
          setSidebarFocused(false);
          unfocusHandler('sidebar');
          break;
      }
    }, 'sidebar');
    return cleanup;
  }, [pushHandler, unfocusHandler]);

  return (
    <div>
      <MainContent />
      <Sidebar focused={sidebarFocused} />
    </div>
  );
}
```

### Pattern 4: Conditional Handler Logic

Use state-based switching within a single handler for simple toggles.

```typescript
export default function PageWithToggle() {
  const { registerHandler } = usePokedexButtons();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const cleanup = registerHandler(button => {
      if (menuOpen) {
        // Menu navigation
        switch(button) {
          case 'up': navigateMenuUp(); break;
          case 'down': navigateMenuDown(); break;
          case 'a': selectMenuItem(); break;
          case 'b': setMenuOpen(false); break;
        }
      } else {
        // Page navigation
        switch(button) {
          case 'left': navigateLeft(); break;
          case 'right': navigateRight(); break;
          case 'start': setMenuOpen(true); break;
          case 'b': goBack(); break;
        }
      }
    });
    return cleanup;
  }, [registerHandler, menuOpen]);

  return <div>{/* content */}</div>;
}
```

### Pattern 5: Grid Navigation

Common pattern for grid-based layouts like Pokedex.

```typescript
export default function GridPage() {
  const { registerHandler } = usePokedexButtons();
  const [row, setRow] = useState(0);
  const [col, setCol] = useState(0);
  const navigate = useNavigate();

  const rows = 4;
  const cols = 3;

  useEffect(() => {
    const cleanup = registerHandler(button => {
      switch(button) {
        case 'up':
          setRow(prev => (prev - 1 + rows) % rows);
          break;
        case 'down':
          setRow(prev => (prev + 1) % rows);
          break;
        case 'left':
          setCol(prev => (prev - 1 + cols) % cols);
          break;
        case 'right':
          setCol(prev => (prev + 1) % cols);
          break;
        case 'a':
          selectGridItem(row, col);
          break;
        case 'b':
          navigate('..');
          break;
      }
    });
    return cleanup;
  }, [registerHandler, row, col, navigate]);

  return <div>{/* grid */}</div>;
}
```

### Pattern 6: Carousel Navigation

```typescript
export default function CarouselPage() {
  const { registerHandler } = usePokedexButtons();
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 5;

  useEffect(() => {
    const cleanup = registerHandler(button => {
      switch(button) {
        case 'left':
          setCurrentSlide(prev => (prev - 1 + totalSlides) % totalSlides);
          break;
        case 'right':
          setCurrentSlide(prev => (prev + 1) % totalSlides);
          break;
        case 'a':
          selectSlide(currentSlide);
          break;
        case 'b':
          navigate('..');
          break;
      }
    });
    return cleanup;
  }, [registerHandler, currentSlide]);

  return <Carousel activeSlide={currentSlide} />;
}
```

---

## Advanced Techniques

### Multiple Persistent Handlers with Priority Switching

When you have multiple UI elements that need to persist but switch focus:

```typescript
export default function ComplexPage() {
  const { pushHandler, focusHandler, unfocusHandler } = usePokedexButtons();
  const [activePanel, setActivePanel] = useState<'main' | 'menu' | 'filter'>('main');

  // Main panel handler
  useEffect(() => {
    const cleanup = pushHandler(button => {
      // Main panel logic
    }, 'main-panel');
    return cleanup;
  }, []);

  // Menu handler
  useEffect(() => {
    const cleanup = pushHandler(button => {
      // Menu logic
    }, 'menu-panel');
    return cleanup;
  }, []);

  // Filter handler
  useEffect(() => {
    const cleanup = pushHandler(button => {
      // Filter logic
    }, 'filter-panel');
    return cleanup;
  }, []);

  // Focus management
  useEffect(() => {
    focusHandler(`${activePanel}-panel`);
  }, [activePanel, focusHandler]);

  return <div>{/* complex UI */}</div>;
}
```

### Temporary Control Override

Override controls temporarily without unmounting:

```typescript
const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);

useEffect(() => {
  if (!confirmDialogOpen) return;

  const cleanup = pushHandler(button => {
    if (button === 'a') {
      confirm();
      setConfirmDialogOpen(false);
    }
    if (button === 'b') {
      cancel();
      setConfirmDialogOpen(false);
    }
  });

  return cleanup;
}, [confirmDialogOpen, pushHandler]);
```

### Directional Navigation with Boundaries

```typescript
const handleDirection = (button: PokedexButton) => {
  switch(button) {
    case 'up':
      setIndex(prev => Math.max(0, prev - 1));
      break;
    case 'down':
      setIndex(prev => Math.min(maxIndex, prev + 1));
      break;
    case 'left':
      if (canGoLeft) navigateLeft();
      break;
    case 'right':
      if (canGoRight) navigateRight();
      break;
  }
};
```

### Looping Navigation

```typescript
const handleLoopingNavigation = (button: PokedexButton) => {
  const totalItems = items.length;

  switch(button) {
    case 'up':
      setIndex(prev => (prev - 1 + totalItems) % totalItems);
      break;
    case 'down':
      setIndex(prev => (prev + 1) % totalItems);
      break;
  }
};
```

---

## Best Practices

### 1. Always Return Cleanup Functions

```typescript
// ✅ Good
useEffect(() => {
  const cleanup = registerHandler(handler);
  return cleanup;
}, [dependencies]);

// ❌ Bad - memory leak
useEffect(() => {
  registerHandler(handler);
}, [dependencies]);
```

### 2. Include All Dependencies

```typescript
// ✅ Good
useEffect(() => {
  const cleanup = registerHandler(button => {
    if (button === 'a') handleSelect(selectedIndex);
  });
  return cleanup;
}, [registerHandler, selectedIndex, handleSelect]);

// ❌ Bad - stale closure
useEffect(() => {
  const cleanup = registerHandler(button => {
    if (button === 'a') handleSelect(selectedIndex);
  });
  return cleanup;
}, [registerHandler]); // Missing selectedIndex, handleSelect
```

### 3. Choose the Right Method

- **`registerHandler`**: Use for page-level controls that should replace all others
- **`pushHandler`**: Use for overlays, modals, or nested contexts
- **`focusHandler/unfocusHandler`**: Use for persistent elements that toggle focus
- **Conditional logic**: Use for simple state-based switching

### 4. Name Your Handlers (When Using Focus)

```typescript
// ✅ Good - named handler
pushHandler(handler, 'pokemon-details-modal');

// ⚠️ Acceptable - auto-generated ID
pushHandler(handler);

// ❌ Bad - can't use focus management
pushHandler(handler); // No ID, can't call focusHandler later
```

### 5. Avoid Handler Collisions

Ensure handler IDs are unique within the same component tree:

```typescript
// ✅ Good - unique IDs
pushHandler(mainHandler, 'pokemon-list-main');
pushHandler(filterHandler, 'pokemon-list-filter');

// ❌ Bad - duplicate IDs
pushHandler(handler1, 'handler');
pushHandler(handler2, 'handler'); // Collision!
```

### 6. Clean State on Navigation

```typescript
useEffect(() => {
  const cleanup = registerHandler(button => {
    if (button === 'b') {
      // Clean up before navigating
      resetState();
      navigate('..');
    }
  });
  return cleanup;
}, [registerHandler, navigate]);
```

---

## Troubleshooting

### Problem: Buttons Not Responding

**Possible Causes:**
1. No handler registered
2. Handler not at top of stack
3. Missing cleanup function causing stale handlers

**Solution:**
```typescript
// Check if handler is registered
useEffect(() => {
  console.log('Registering handler');
  const cleanup = registerHandler(button => {
    console.log('Button pressed:', button);
    // Your logic
  });
  return () => {
    console.log('Cleaning up handler');
    cleanup();
  };
}, [registerHandler]);
```

### Problem: Parent Controls Still Active After Modal Opens

**Cause:** Using `registerHandler` in modal instead of `pushHandler`

**Solution:**
```typescript
// ❌ Wrong - replaces parent handler
useEffect(() => {
  const cleanup = registerHandler(modalHandler);
  return cleanup;
}, []);

// ✅ Correct - stacks on top of parent
useEffect(() => {
  const cleanup = pushHandler(modalHandler);
  return cleanup;
}, []);
```

### Problem: Controls Not Restoring After Unfocus

**Cause:** Handler ID mismatch or handler was removed

**Solution:**
```typescript
// Ensure consistent ID
const HANDLER_ID = 'my-handler';

useEffect(() => {
  const cleanup = pushHandler(handler, HANDLER_ID);
  return cleanup;
}, []);

// Later...
unfocusHandler(HANDLER_ID); // Use same ID
```

### Problem: Stale State in Handler

**Cause:** Missing dependencies in useEffect

**Solution:**
```typescript
// ❌ Stale closure
const [count, setCount] = useState(0);
useEffect(() => {
  const cleanup = registerHandler(() => {
    console.log(count); // Always logs 0
  });
  return cleanup;
}, [registerHandler]); // Missing count

// ✅ Fresh closure
useEffect(() => {
  const cleanup = registerHandler(() => {
    console.log(count); // Logs current count
  });
  return cleanup;
}, [registerHandler, count]); // Include count
```

### Problem: Multiple Handlers Firing

**Cause:** Not returning cleanup function or multiple registrations

**Solution:**
```typescript
// ✅ Proper cleanup
useEffect(() => {
  const cleanup = registerHandler(handler);
  return cleanup; // Removes handler on unmount/re-render
}, [registerHandler]);
```

---

## Examples from the Codebase

### Grid Layout Navigation
See: `src/pages/pokedex/layouts/grid.tsx`

### Carousel Navigation
See: `src/pages/pokedex/layouts/carousel.tsx`

### List Navigation
See: `src/pages/pokedex/pokemon/list.tsx`

### Modal/Overlay Pattern
See: `src/pages/pokedex/pokemon/filter/color.tsx` (Selector component)

### Error Screen
See: `src/layouts/pokedex-layout.tsx` (ErrorScreen component)

---

## Migration Guide

### From Old Pattern (Pre-Stack)

```typescript
// ❌ Old way
useEffect(() => {
  registerHandler(handler);
}, [registerHandler]);

// ✅ New way
useEffect(() => {
  const cleanup = registerHandler(handler);
  return cleanup;
}, [registerHandler]);
```

The new pattern ensures handlers are properly cleaned up when components unmount or dependencies change.

---

## Summary

The Pokedex Controls system provides three complementary approaches:

1. **Stack Management** (`registerHandler`, `pushHandler`, `popHandler`)
   - Automatic lifecycle-based context switching
   - Best for modals, overlays, nested navigation

2. **Focus Management** (`focusHandler`, `unfocusHandler`)
   - Manual control switching for persistent elements
   - Best for tabbed interfaces, sidebars

3. **Conditional Logic**
   - State-based switching within a single handler
   - Best for simple toggles

Choose the pattern that best fits your use case, and remember to always return cleanup functions!
