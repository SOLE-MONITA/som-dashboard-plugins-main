import { CoreStart } from 'opensearch-dashboards/public';
import { createGetterSetter } from '../../../src/plugins/opensearch_dashboards_utils/common';
import { SomCorePluginStart } from '../../som-core/public';

export const [getCore, setCore] = createGetterSetter<CoreStart>('Core');
export const [getSomCore, setSomCore] =
  createGetterSetter<SomCorePluginStart>('SomCore');
