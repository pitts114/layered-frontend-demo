import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { LocalStorageService } from './localStorage';

describe('LocalStorageService', () => {
  let service: LocalStorageService;
  let mockLocalStorage: Record<string, string>;

  beforeEach(() => {
    // Mock localStorage
    mockLocalStorage = {};

    global.localStorage = {
      getItem: vi.fn((key: string) => mockLocalStorage[key] || null),
      setItem: vi.fn((key: string, value: string) => {
        mockLocalStorage[key] = value;
      }),
      removeItem: vi.fn((key: string) => {
        delete mockLocalStorage[key];
      }),
      clear: vi.fn(() => {
        mockLocalStorage = {};
      }),
      key: vi.fn(),
      length: 0,
    };

    service = new LocalStorageService();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getItem', () => {
    it('should return parsed JSON value', () => {
      mockLocalStorage['test-key'] = JSON.stringify({ foo: 'bar' });

      const result = service.getItem('test-key');

      expect(result).toEqual({ foo: 'bar' });
      expect(global.localStorage.getItem).toHaveBeenCalledWith('test-key');
    });

    it('should return null when key does not exist', () => {
      const result = service.getItem('nonexistent-key');

      expect(result).toBeNull();
    });

    it('should return null and log warning when JSON parsing fails', () => {
      const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      mockLocalStorage['invalid-json'] = 'not valid json {';

      const result = service.getItem('invalid-json');

      expect(result).toBeNull();
      expect(consoleWarnSpy).toHaveBeenCalled();
    });

    it('should handle errors gracefully', () => {
      const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      vi.spyOn(global.localStorage, 'getItem').mockImplementation(() => {
        throw new Error('Storage error');
      });

      const result = service.getItem('test-key');

      expect(result).toBeNull();
      expect(consoleWarnSpy).toHaveBeenCalled();
    });
  });

  describe('setItem', () => {
    it('should serialize and store value', () => {
      const value = { foo: 'bar', baz: 123 };

      service.setItem('test-key', value);

      expect(mockLocalStorage['test-key']).toBe(JSON.stringify(value));
      expect(global.localStorage.setItem).toHaveBeenCalledWith('test-key', JSON.stringify(value));
    });

    it('should handle primitive values', () => {
      service.setItem('string-key', 'hello');
      service.setItem('number-key', 42);
      service.setItem('boolean-key', true);

      expect(mockLocalStorage['string-key']).toBe('"hello"');
      expect(mockLocalStorage['number-key']).toBe('42');
      expect(mockLocalStorage['boolean-key']).toBe('true');
    });

    it('should handle errors gracefully', () => {
      const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      vi.spyOn(global.localStorage, 'setItem').mockImplementation(() => {
        throw new Error('Storage full');
      });

      // Should not throw
      service.setItem('test-key', { foo: 'bar' });

      expect(consoleWarnSpy).toHaveBeenCalled();
    });
  });

  describe('removeItem', () => {
    it('should remove item from storage', () => {
      mockLocalStorage['test-key'] = 'value';

      service.removeItem('test-key');

      expect(mockLocalStorage['test-key']).toBeUndefined();
      expect(global.localStorage.removeItem).toHaveBeenCalledWith('test-key');
    });

    it('should handle errors gracefully', () => {
      const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      vi.spyOn(global.localStorage, 'removeItem').mockImplementation(() => {
        throw new Error('Storage error');
      });

      // Should not throw
      service.removeItem('test-key');

      expect(consoleWarnSpy).toHaveBeenCalled();
    });
  });
});
