import {
  PluginInitializerContext,
  CoreSetup,
  CoreStart,
  Plugin,
  Logger,
} from 'opensearch-dashboards/server';

import {
  PluginSetup,
  SomCheckUpdatesPluginSetup,
  SomCheckUpdatesPluginStart,
  AppPluginStartDependencies,
} from './types';
import { defineRoutes } from './routes';
import {
  availableUpdatesObject,
  userPreferencesObject,
} from './services/saved-object/types';
import {
  setCore,
  setSomCore,
  setInternalSavedObjectsClient,
  setSomCheckUpdatesServices,
} from './plugin-services';
import { ISecurityFactory } from '../../som-core/server/services/security-factory';

declare module 'opensearch-dashboards/server' {
  interface RequestHandlerContext {
    som_check_updates: {
      logger: Logger;
      security: ISecurityFactory;
    };
  }
}

export class SomCheckUpdatesPlugin
  implements Plugin<SomCheckUpdatesPluginSetup, SomCheckUpdatesPluginStart>
{
  private readonly logger: Logger;

  constructor(initializerContext: PluginInitializerContext) {
    this.logger = initializerContext.logger.get();
  }

  public async setup(core: CoreSetup, plugins: PluginSetup) {
    this.logger.debug('som_check_updates: Setup');

    setSomCore(plugins.somCore);
    setSomCheckUpdatesServices({ logger: this.logger });

    core.http.registerRouteHandlerContext('som_check_updates', () => {
      return {
        logger: this.logger,
        security: plugins.somCore.dashboardSecurity,
      };
    });

    const router = core.http.createRouter();

    // Register saved objects types
    core.savedObjects.registerType(availableUpdatesObject);
    core.savedObjects.registerType(userPreferencesObject);

    // Register server side APIs
    defineRoutes(router);

    return {};
  }

  public start(
    core: CoreStart,
    plugins: AppPluginStartDependencies,
  ): SomCheckUpdatesPluginStart {
    this.logger.debug('somCheckUpdates: Started');

    const internalSavedObjectsClient =
      core.savedObjects.createInternalRepository();
    setCore(core);

    setInternalSavedObjectsClient(internalSavedObjectsClient);

    return {};
  }

  public stop() {}
}
