import { createContext, useContext, useRef, useCallback, type ReactNode } from 'react';

type PokedexButton = 'up' | 'down' | 'left' | 'right' | 'a' | 'b' | 'start' | 'select';
type PokedexButtonHandler = (direction: PokedexButton) => void;

type PokedexButtonContextType = {
  onPokedexButton: PokedexButtonHandler;
  registerHandler: (handler: PokedexButtonHandler) => () => void;
  pushHandler: (handler: PokedexButtonHandler) => () => void;
  popHandler: () => void;
};

const PokedexButtonContext = createContext<PokedexButtonContextType | null>(null);

export function PokedexButtonProvider({ children }: { children: ReactNode }) {
  const handlerStackRef = useRef<PokedexButtonHandler[]>([]);

  const onPokedexButton = useCallback((direction: PokedexButton) => {
    const stack = handlerStackRef.current;
    const currentHandler = stack[stack.length - 1];
    if (currentHandler) {
      currentHandler(direction);
    }
  }, []);

  const pushHandler = useCallback((handler: PokedexButtonHandler) => {
    handlerStackRef.current.push(handler);
    return () => {
      const index = handlerStackRef.current.indexOf(handler);
      if (index !== -1) {
        handlerStackRef.current.splice(index, 1);
      }
    };
  }, []);

  const popHandler = useCallback(() => {
    handlerStackRef.current.pop();
  }, []);

  // Backwards compatibility: registerHandler replaces the handler instead of stacking
  const registerHandler = useCallback((handler: PokedexButtonHandler) => {
    handlerStackRef.current = [handler];
    return () => {
      handlerStackRef.current = [];
    };
  }, []);

  return (
    <PokedexButtonContext.Provider value={{ onPokedexButton, registerHandler, pushHandler, popHandler }}>
      {children}
    </PokedexButtonContext.Provider>
  );
}

export const usePokedexButtons = () => {
  const context = useContext(PokedexButtonContext);
  if (!context) throw new Error('usePokedexButtons must be used within PokedexButtonProvider');
  return context;
};
