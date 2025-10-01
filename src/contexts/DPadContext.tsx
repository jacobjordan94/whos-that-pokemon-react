import { createContext, useContext, useRef, useCallback, type ReactNode } from 'react';

type DPadDirection = 'up' | 'down' | 'left' | 'right';
type DPadHandler = (direction: DPadDirection) => void;

type DPadContextType = {
  onDPad: DPadHandler;
  registerHandler: (handler: DPadHandler) => void;
};

const DPadContext = createContext<DPadContextType | null>(null);

export function DPadProvider({ children }: { children: ReactNode }) {
  const handlerRef = useRef<DPadHandler>(() => {});

  const onDPad = useCallback((direction: DPadDirection) => {
    handlerRef.current(direction);
  }, []);

  const registerHandler = useCallback((newHandler: DPadHandler) => {
    handlerRef.current = newHandler;
  }, []);

  return (
    <DPadContext.Provider value={{ onDPad, registerHandler }}>
      {children}
    </DPadContext.Provider>
  );
}

export const useDPad = () => {
  const context = useContext(DPadContext);
  if (!context) throw new Error('useDPad must be used within DPadProvider');
  return context;
};
