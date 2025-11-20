/**
 * Known fields loader - loads known fields from generated JSON files
 *
 * This module loads the known fields that are automatically generated
 * from Som index templates, ensuring they're always in sync with
 * the official field definitions.
 */

// Import index type constants
import {
  SOM_INDEX_TYPE_ALERTS,
  SOM_INDEX_TYPE_ARCHIVES,
  SOM_INDEX_TYPE_EVENTS_ACCESS_MANAGEMENT,
  SOM_INDEX_TYPE_EVENTS_APPLICATIONS,
  SOM_INDEX_TYPE_EVENTS_CLOUD_SERVICES,
  SOM_INDEX_TYPE_EVENTS_CLOUD_SERVICES_AWS,
  SOM_INDEX_TYPE_EVENTS_CLOUD_SERVICES_AZURE,
  SOM_INDEX_TYPE_EVENTS_CLOUD_SERVICES_GCP,
  SOM_INDEX_TYPE_EVENTS_NETWORK_ACTIVITY,
  SOM_INDEX_TYPE_EVENTS_OTHER,
  SOM_INDEX_TYPE_EVENTS_SECURITY,
  SOM_INDEX_TYPE_EVENTS_SYSTEM_ACTIVITY,
  SOM_INDEX_TYPE_MONITORING,
  SOM_INDEX_TYPE_STATISTICS,
  SOM_INDEX_TYPE_STATES_VULNERABILITIES,
  SOM_INDEX_TYPE_STATES_FIM_FILES,
  SOM_INDEX_TYPE_STATES_FIM_REGISTRIES_KEYS,
  SOM_INDEX_TYPE_STATES_FIM_REGISTRIES_VALUES,
  SOM_INDEX_TYPE_STATES_INVENTORY,
  SOM_INDEX_TYPE_STATES_INVENTORY_SYSTEM,
  SOM_INDEX_TYPE_STATES_INVENTORY_HARDWARE,
  SOM_INDEX_TYPE_STATES_INVENTORY_NETWORKS,
  SOM_INDEX_TYPE_STATES_INVENTORY_PACKAGES,
  SOM_INDEX_TYPE_STATES_INVENTORY_PORTS,
  SOM_INDEX_TYPE_STATES_INVENTORY_PROCESSES,
  SOM_INDEX_TYPE_STATES_INVENTORY_PROTOCOLS,
  SOM_INDEX_TYPE_STATES_INVENTORY_USERS,
  SOM_INDEX_TYPE_STATES_INVENTORY_GROUPS,
  SOM_INDEX_TYPE_STATES_INVENTORY_SERVICES,
  SOM_INDEX_TYPE_STATES_INVENTORY_INTERFACES,
  SOM_INDEX_TYPE_STATES_INVENTORY_HOTFIXES,
  SOM_INDEX_TYPE_STATES_INVENTORY_BROWSER_EXTENSIONS,
  SOM_INDEX_TYPE_STATES_SCA,
} from '../../common/constants';

// Import generated known fields JSON files
import alertsFields from '../../common/known-fields/alerts.json';
import archivesFields from '../../common/known-fields/archives.json';
import eventsAccessManagementFields from '../../common/known-fields/events-access-management.json';
import eventsApplicationsFields from '../../common/known-fields/events-applications.json';
import eventsCloudServicesFields from '../../common/known-fields/events-cloud-services.json';
import eventsCloudServicesAWSFields from '../../common/known-fields/events-cloud-services-aws.json';
import eventsCloudServicesAzureFields from '../../common/known-fields/events-cloud-services-azure.json';
import eventsCloudServicesGCPFields from '../../common/known-fields/events-cloud-services-gcp.json';
import eventsNetworkActivityFields from '../../common/known-fields/events-network-activity.json';
import eventsOtherFields from '../../common/known-fields/events-other.json';
import eventsSecurityFields from '../../common/known-fields/events-security.json';
import eventsSystemActivityFields from '../../common/known-fields/events-system-activity.json';
import vulnerabilitiesFields from '../../common/known-fields/states-vulnerabilities.json';
import fimFilesFields from '../../common/known-fields/states-fim-files.json';
import fimRegistriesKeysFields from '../../common/known-fields/states-fim-registries-keys.json';
import fimRegistriesValuesFields from '../../common/known-fields/states-fim-registries-keys.json';
import inventoryFields from '../../common/known-fields/states-inventory.json';
import inventorySystemFields from '../../common/known-fields/states-inventory-system.json';
import inventoryHardwareFields from '../../common/known-fields/states-inventory-hardware.json';
import inventoryNetworksFields from '../../common/known-fields/states-inventory-networks.json';
import inventoryPackagesFields from '../../common/known-fields/states-inventory-packages.json';
import inventoryPortsFields from '../../common/known-fields/states-inventory-ports.json';
import inventoryProcessesFields from '../../common/known-fields/states-inventory-processes.json';
import inventoryProtocolsFields from '../../common/known-fields/states-inventory-protocols.json';
import inventoryUsersFields from '../../common/known-fields/states-inventory-users.json';
import inventoryGroupsFields from '../../common/known-fields/states-inventory-groups.json';
import inventoryServicesFields from '../../common/known-fields/states-inventory-services.json';
import inventoryInterfacesFields from '../../common/known-fields/states-inventory-interfaces.json';
import inventoryHotfixesFields from '../../common/known-fields/states-inventory-hotfixes.json';
import inventoryBrowserExtensionsFields from '../../common/known-fields/states-inventory-browser-extensions.json';
import inventorySCAFields from '../../common/known-fields/states-sca.json';
import statisticsFields from '../../common/known-fields/statistics.json';
import monitoringFields from '../../common/known-fields/monitoring.json';

// Use generated fields as the primary source
export const KnownFields = alertsFields;

/**
 * Unified known fields mapping for all index types
 * Uses SOM_INDEX_TYPE_* constants as keys
 */
export const KnownFieldsByIndexType = {
  // Main index types
  [SOM_INDEX_TYPE_ALERTS]: alertsFields,
  [SOM_INDEX_TYPE_MONITORING]: monitoringFields,
  [SOM_INDEX_TYPE_STATISTICS]: statisticsFields,
  [SOM_INDEX_TYPE_ARCHIVES]: archivesFields,

  // Events
  [SOM_INDEX_TYPE_EVENTS_ACCESS_MANAGEMENT]: eventsAccessManagementFields,
  [SOM_INDEX_TYPE_EVENTS_APPLICATIONS]: eventsApplicationsFields,
  [SOM_INDEX_TYPE_EVENTS_CLOUD_SERVICES]: eventsCloudServicesFields,
  [SOM_INDEX_TYPE_EVENTS_CLOUD_SERVICES_AWS]: eventsCloudServicesAWSFields,
  [SOM_INDEX_TYPE_EVENTS_CLOUD_SERVICES_AZURE]:
    eventsCloudServicesAzureFields,
  [SOM_INDEX_TYPE_EVENTS_CLOUD_SERVICES_GCP]: eventsCloudServicesGCPFields,
  [SOM_INDEX_TYPE_EVENTS_NETWORK_ACTIVITY]: eventsNetworkActivityFields,
  [SOM_INDEX_TYPE_EVENTS_OTHER]: eventsOtherFields,
  [SOM_INDEX_TYPE_EVENTS_SECURITY]: eventsSecurityFields,
  [SOM_INDEX_TYPE_EVENTS_SYSTEM_ACTIVITY]: eventsSystemActivityFields,

  // States index types
  [SOM_INDEX_TYPE_STATES_VULNERABILITIES]: vulnerabilitiesFields,
  [SOM_INDEX_TYPE_STATES_FIM_FILES]: fimFilesFields,
  [SOM_INDEX_TYPE_STATES_FIM_REGISTRIES_KEYS]: fimRegistriesKeysFields,
  [SOM_INDEX_TYPE_STATES_FIM_REGISTRIES_VALUES]: fimRegistriesValuesFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY]: inventoryFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_SYSTEM]: inventorySystemFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_HARDWARE]: inventoryHardwareFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_NETWORKS]: inventoryNetworksFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_PACKAGES]: inventoryPackagesFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_PORTS]: inventoryPortsFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_PROCESSES]: inventoryProcessesFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_PROTOCOLS]: inventoryProtocolsFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_USERS]: inventoryUsersFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_GROUPS]: inventoryGroupsFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_SERVICES]: inventoryServicesFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_INTERFACES]: inventoryInterfacesFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_HOTFIXES]: inventoryHotfixesFields,
  [SOM_INDEX_TYPE_STATES_INVENTORY_BROWSER_EXTENSIONS]:
    inventoryBrowserExtensionsFields,
  [SOM_INDEX_TYPE_STATES_SCA]: inventorySCAFields,
};

/**
 * Get known fields by index type
 * @param {string} indexType - The index type constant value (e.g., 'alerts', 'states-vulnerabilities')
 * @returns {Array|null} The known fields for the index type or null if not found
 */
export function getKnownFieldsByIndexType(indexType) {
  return KnownFieldsByIndexType[indexType] || null;
}
