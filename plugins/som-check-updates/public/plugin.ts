import { CoreSetup, CoreStart, Plugin } from 'opensearch-dashboards/public';
import {
  AppPluginStartDependencies,
  SomCheckUpdatesPluginSetup,
  SomCheckUpdatesPluginStart,
} from './types';
import { UpdatesNotification } from './components/updates-notification';
import { DismissNotificationCheck } from './components/dismiss-notification-check';
import { setCore, setSomCore } from './plugin-services';
import { getAvailableUpdates } from './services';

export class SomCheckUpdatesPlugin
  implements Plugin<SomCheckUpdatesPluginSetup, SomCheckUpdatesPluginStart> {
  public setup(core: CoreSetup): SomCheckUpdatesPluginSetup {
    return {};
  }

  public start(core: CoreStart, plugins: AppPluginStartDependencies): SomCheckUpdatesPluginStart {
    setCore(core);
    setSomCore(plugins.somCore);

    return {
      UpdatesNotification,
      getAvailableUpdates,
      DismissNotificationCheck,
    };
  }

  public stop() {}
}
