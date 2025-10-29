import { useEffect } from 'react';
import { usePokedexButtons } from '@/contexts/pokedex-buttons';
import { useButtonPress } from '@/contexts/button-press-context';

type PokedexButton = 'up' | 'down' | 'left' | 'right' | 'a' | 'b' | 'start' | 'select';

// Keyboard mapping configuration
const KEY_MAP: Record<string, PokedexButton> = {
  // D-Pad - WASD
  'w': 'up',
  'a': 'left',
  's': 'down',
  'd': 'right',
  // D-Pad - Arrow keys
  'ArrowUp': 'up',
  'ArrowLeft': 'left',
  'ArrowDown': 'down',
  'ArrowRight': 'right',

  // Action buttons
  'x': 'a',        // x
  ' ': 'a',        // Space
  '.': 'a',        // Period

  'Escape': 'b',   // Escape
  'z': 'b',        // Escape
  ',': 'b',        // Comma

  // Start/Select
  'q': 'select',
  'e': 'start',
  'Shift': 'select',
  'Enter': 'start'
};

export default function useKeyboardControls() {
  const { onPokedexButton } = usePokedexButtons();
  const { triggerButtonPress } = useButtonPress();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const button = KEY_MAP[event.key];

      if (button) {
        // Prevent default browser behavior for mapped keys
        event.preventDefault();

        // Trigger visual feedback
        triggerButtonPress(button);

        // Execute button action
        onPokedexButton(button);
      }
    };

    // Add event listener
    window.addEventListener('keydown', handleKeyDown);

    // Cleanup on unmount
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onPokedexButton, triggerButtonPress]);
}
