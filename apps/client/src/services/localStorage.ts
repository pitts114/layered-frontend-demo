import type { StorageService } from '@obm/domain';

export class LocalStorageService implements StorageService {
  getItem<T = unknown>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      if (item === null) {
        return null;
      }
      return JSON.parse(item) as T;
    } catch (error) {
      // Silent failure - return null if parsing fails
      console.warn(`Failed to get item from localStorage: ${key}`, error);
      return null;
    }
  }

  setItem<T = unknown>(key: string, value: T): void {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
    } catch (error) {
      // Silent failure - log warning
      console.warn(`Failed to set item in localStorage: ${key}`, error);
    }
  }

  removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      // Silent failure - log warning
      console.warn(`Failed to remove item from localStorage: ${key}`, error);
    }
  }
}

export const localStorageService = new LocalStorageService();
