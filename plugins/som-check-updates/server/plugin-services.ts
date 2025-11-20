import {
  CoreStart,
  ISavedObjectsRepository,
  Logger,
} from 'opensearch-dashboards/server';
import { createGetterSetter } from '../../../src/plugins/opensearch_dashboards_utils/common';
import { SomCorePluginStart } from '../../som-core/server';

export const [getInternalSavedObjectsClient, setInternalSavedObjectsClient] =
  createGetterSetter<ISavedObjectsRepository>('SavedObjectsRepository');
export const [getCore, setCore] = createGetterSetter<CoreStart>('Core');
export const [getSomCore, setSomCore] =
  createGetterSetter<SomCorePluginStart>('SomCore');
export const [getSomCheckUpdatesServices, setSomCheckUpdatesServices] =
  createGetterSetter<{ logger: Logger }>('SomCheckUpdatesServices');
