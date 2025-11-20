import { PluginInitializerContext } from '../../../src/core/server';
import { SomCorePlugin } from './plugin';

// This exports static code and TypeScript types,
// as well as, OpenSearch Dashboards Platform `plugin()` initializer.

export function plugin(initializerContext: PluginInitializerContext) {
  return new SomCorePlugin(initializerContext);
}

export type { SomCorePluginSetup, SomCorePluginStart } from './types';
export type { IConfigurationEnhanced } from './services/enhance-configuration';
