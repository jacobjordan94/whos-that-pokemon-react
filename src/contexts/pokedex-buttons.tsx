import { createContext, useContext, useRef, useCallback, type ReactNode } from 'react';

type PokedexButton = 'up' | 'down' | 'left' | 'right' | 'a' | 'b' | 'start' | 'select';
type PokedexButtonHandler = (direction: PokedexButton) => void;

type HandlerEntry = {
  id: string;
  handler: PokedexButtonHandler;
  originalIndex?: number; // Track original position when focused
};

type PokedexButtonContextType = {
  onPokedexButton: PokedexButtonHandler;
  registerHandler: (handler: PokedexButtonHandler) => () => void;
  pushHandler: (handler: PokedexButtonHandler, id?: string) => () => void;
  popHandler: () => void;
  focusHandler: (id: string) => void;
  unfocusHandler: (id: string) => void;
};

const PokedexButtonContext = createContext<PokedexButtonContextType | null>(null);

let handlerIdCounter = 0;

export function PokedexButtonProvider({ children }: { children: ReactNode }) {
  const handlerStackRef = useRef<HandlerEntry[]>([]);
  const focusedHandlersRef = useRef<Set<string>>(new Set());

  const onPokedexButton = useCallback((direction: PokedexButton) => {
    const stack = handlerStackRef.current;
    const currentEntry = stack[stack.length - 1];
    if (currentEntry) {
      currentEntry.handler(direction);
    }
  }, []);

  const pushHandler = useCallback((handler: PokedexButtonHandler, id?: string) => {
    const handlerId = id || `handler-${handlerIdCounter++}`;
    const entry: HandlerEntry = { id: handlerId, handler };
    handlerStackRef.current.push(entry);

    return () => {
      const index = handlerStackRef.current.findIndex(e => e.id === handlerId);
      if (index !== -1) {
        handlerStackRef.current.splice(index, 1);
        focusedHandlersRef.current.delete(handlerId);
      }
    };
  }, []);

  const popHandler = useCallback(() => {
    const popped = handlerStackRef.current.pop();
    if (popped) {
      focusedHandlersRef.current.delete(popped.id);
    }
  }, []);

  const focusHandler = useCallback((id: string) => {
    const stack = handlerStackRef.current;
    const index = stack.findIndex(e => e.id === id);

    if (index !== -1 && index !== stack.length - 1) {
      const entry = stack[index];
      // Store original position if not already focused
      if (entry.originalIndex === undefined) {
        entry.originalIndex = index;
      }
      // Move to top
      stack.splice(index, 1);
      stack.push(entry);
      focusedHandlersRef.current.add(id);
    }
  }, []);

  const unfocusHandler = useCallback((id: string) => {
    const stack = handlerStackRef.current;
    const currentIndex = stack.findIndex(e => e.id === id);

    if (currentIndex !== -1) {
      const entry = stack[currentIndex];

      if (entry.originalIndex !== undefined && focusedHandlersRef.current.has(id)) {
        // Remove from current position
        stack.splice(currentIndex, 1);

        // Calculate correct insertion position (accounting for removed item)
        const insertIndex = entry.originalIndex <= currentIndex
          ? entry.originalIndex
          : entry.originalIndex;

        // Insert at original position
        stack.splice(insertIndex, 0, entry);

        // Clear original index
        delete entry.originalIndex;
        focusedHandlersRef.current.delete(id);
      }
    }
  }, []);

  // Backwards compatibility: registerHandler replaces the handler instead of stacking
  const registerHandler = useCallback((handler: PokedexButtonHandler) => {
    const handlerId = `handler-${handlerIdCounter++}`;
    const entry: HandlerEntry = { id: handlerId, handler };
    handlerStackRef.current = [entry];

    return () => {
      handlerStackRef.current = [];
      focusedHandlersRef.current.clear();
    };
  }, []);

  return (
    <PokedexButtonContext.Provider value={{ onPokedexButton, registerHandler, pushHandler, popHandler, focusHandler, unfocusHandler }}>
      {children}
    </PokedexButtonContext.Provider>
  );
}

export const usePokedexButtons = () => {
  const context = useContext(PokedexButtonContext);
  if (!context) throw new Error('usePokedexButtons must be used within PokedexButtonProvider');
  return context;
};
