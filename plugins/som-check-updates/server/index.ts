import { PluginInitializerContext } from '../../../src/core/server';
import { SomCheckUpdatesPlugin } from './plugin';

// This exports static code and TypeScript types,
// as well as, OpenSearch Dashboards Platform `plugin()` initializer.

export function plugin(initializerContext: PluginInitializerContext) {
  return new SomCheckUpdatesPlugin(initializerContext);
}

export { SomCheckUpdatesPluginSetup, SomCheckUpdatesPluginStart } from './types';
