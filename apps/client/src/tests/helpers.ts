import { ApiClient } from '@obm/api-client';
import { setupStore, type AppStore } from '@obm/domain';
import type { Services } from '@obm/domain';

/**
 * Creates a Services object with a mock ApiClient for testing.
 */
export function createTestServices(): Services {
  // For unit tests, we use an empty mock ApiClient since RTK Query doesn't actually use it
  const apiClient = {} as ApiClient;

  // Mock storageService for tests
  const storageService = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
  };

  return {
    apiClient,
    storageService,
  };
}

/**
 * Creates a Redux store with mock services for unit testing.
 */
export function createTestStore(services?: Services): AppStore {
  const testServices = services || createTestServices();
  return setupStore(testServices);
}
