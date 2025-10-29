import { createContext, useContext, useRef, useCallback, useState, type ReactNode } from 'react';

type PokedexButton = 'up' | 'down' | 'left' | 'right' | 'a' | 'b' | 'start' | 'select';

type ButtonPressContextType = {
  pressedButton: PokedexButton | null;
  setPressedButton: (button: PokedexButton | null) => void;
  triggerButtonPress: (button: PokedexButton) => void;
};

const ButtonPressContext = createContext<ButtonPressContextType | null>(null);

const PRESS_DURATION = 150; // milliseconds

export function ButtonPressProvider({ children }: { children: ReactNode }) {
  const [pressedButton, setPressedButton] = useState<PokedexButton | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const triggerButtonPress = useCallback((button: PokedexButton) => {
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set the pressed button
    setPressedButton(button);

    // Clear after animation duration
    timeoutRef.current = window.setTimeout(() => {
      setPressedButton(null);
      timeoutRef.current = null;
    }, PRESS_DURATION);
  }, []);

  return (
    <ButtonPressContext.Provider value={{ pressedButton, setPressedButton, triggerButtonPress }}>
      {children}
    </ButtonPressContext.Provider>
  );
}

export const useButtonPress = () => {
  const context = useContext(ButtonPressContext);
  if (!context) throw new Error('useButtonPress must be used within ButtonPressProvider');
  return context;
};
