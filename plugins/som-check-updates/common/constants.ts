export const PLUGIN_ID = 'somCheckUpdates';
export const PLUGIN_NAME = 'som_check_updates';

export const SAVED_OBJECT_UPDATES = 'som-check-updates-available-updates';
export const SAVED_OBJECT_USER_PREFERENCES = 'som-check-updates-user-preferences';

export enum routes {
  checkUpdates = '/api/som-check-updates/updates',
  userPreferences = '/api/som-check-updates/user-preferences/me',
}
