import { createContext, useContext, useRef, useCallback, type ReactNode } from 'react';

type PokedexButton = 'up' | 'down' | 'left' | 'right' | 'a' | 'b' | 'start' | 'select';
type PokedexButtonHandler = (direction: PokedexButton) => void;

type PokedexButtonContextType = {
  onPokedexButton: PokedexButtonHandler;
  registerHandler: (handler: PokedexButtonHandler) => void;
};

const PokedexButtonContext = createContext<PokedexButtonContextType | null>(null);

export function PokedexButtonProvider({ children }: { children: ReactNode }) {
  const handlerRef = useRef<PokedexButtonHandler>(() => {});

  const onPokedexButton = useCallback((direction: PokedexButton) => {
    handlerRef.current(direction);
  }, []);

  const registerHandler = useCallback((newHandler: PokedexButtonHandler) => {
    handlerRef.current = newHandler;
  }, []);

  return (
    <PokedexButtonContext.Provider value={{ onPokedexButton, registerHandler }}>
      {children}
    </PokedexButtonContext.Provider>
  );
}

export const usePokedexButtons = () => {
  const context = useContext(PokedexButtonContext);
  if (!context) throw new Error('usePokedexButtons must be used within PokedexButtonProvider');
  return context;
};
