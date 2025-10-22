import type { ApiClient } from '@obm/api-client';
import type { StorageService } from './storageService';

export interface Services {
  apiClient: ApiClient;
  storageService: StorageService;
}
