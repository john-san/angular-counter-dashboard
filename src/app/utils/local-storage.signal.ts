import { signal, effect, WritableSignal } from '@angular/core';

export function localStorageSignal<T>(key: string, initialValue: T): WritableSignal<T> {
  // Try to load from localStorage, fall back to initial value
  const stored = localStorage.getItem(key);
  let value = initialValue;

  try {
    value = stored ? JSON.parse(stored) : initialValue;
  } catch (e) {
    console.error(`Failed to parse localStorage key "${key}":`, e);
    localStorage.removeItem(key); // Clear corrupted data
  }

  // Create the signal with the loaded value
  const sig = signal<T>(value);

  // Effect: whenever the signal changes, save to localStorage
  effect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(sig()));
    } catch (e) {
      console.error(`Failed to save to localStorage:`, e);
    }
  });

  return sig;
}
