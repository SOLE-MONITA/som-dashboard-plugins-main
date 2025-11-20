import { ISecurityFactory } from '../../som-core/server/services/security-factory';
import { SomCorePluginStart } from '../../som-core/server';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface AppPluginStartDependencies {}
// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface SomCheckUpdatesPluginSetup {}
// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface SomCheckUpdatesPluginStart {}

export type PluginSetup = {
  securityDashboards?: {}; // TODO: Add OpenSearch Dashboards Security interface
  somCore: { dashboardSecurity: ISecurityFactory };
};

export interface AppPluginStartDependencies {
  somCore: SomCorePluginStart;
}
