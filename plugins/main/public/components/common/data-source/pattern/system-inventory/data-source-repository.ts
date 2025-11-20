import {
  SOM_IT_HYGIENE_HARDWARE_PATTERN,
  SOM_IT_HYGIENE_HOTFIXES_PATTERN,
  SOM_IT_HYGIENE_INTERFACES_PATTERN,
  SOM_IT_HYGIENE_NETWORKS_PATTERN,
  SOM_IT_HYGIENE_PACKAGES_PATTERN,
  SOM_IT_HYGIENE_PATTERN,
  SOM_IT_HYGIENE_PORTS_PATTERN,
  SOM_IT_HYGIENE_PROCESSES_PATTERN,
  SOM_IT_HYGIENE_PROTOCOLS_PATTERN,
  SOM_IT_HYGIENE_SYSTEM_PATTERN,
  SOM_IT_HYGIENE_USERS_PATTERN,
  SOM_IT_HYGIENE_GROUPS_PATTERN,
  SOM_IT_HYGIENE_SERVICES_PATTERN,
  SOM_IT_HYGIENE_BROWSER_EXTENSIONS_PATTERN,
} from '../../../../../../common/constants';
import { createPatternDataSourceRepositoryUseValue } from '../pattern-data-source-repository-use-setting-value';

export const SystemInventoryStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_IT_HYGIENE_PATTERN);

export const SystemInventoryNetworksStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_IT_HYGIENE_NETWORKS_PATTERN);

export const SystemInventoryInterfacesStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(
    SOM_IT_HYGIENE_INTERFACES_PATTERN,
  );

export const SystemInventoryProtocolsStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_IT_HYGIENE_PROTOCOLS_PATTERN);

export const SystemInventoryProcessesStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_IT_HYGIENE_PROCESSES_PATTERN);

export const SystemInventoryUsersStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_IT_HYGIENE_USERS_PATTERN);

export const SystemInventoryGroupsStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_IT_HYGIENE_GROUPS_PATTERN);

export const SystemInventoryTrafficStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_IT_HYGIENE_PORTS_PATTERN);

export const SystemInventoryPackagesStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_IT_HYGIENE_PACKAGES_PATTERN);

export const SystemInventoryHotfixesStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_IT_HYGIENE_HOTFIXES_PATTERN);

export const SystemInventorySystemStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_IT_HYGIENE_SYSTEM_PATTERN);

export const SystemInventoryHardwareStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_IT_HYGIENE_HARDWARE_PATTERN);

export const SystemInventoryServicesStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_IT_HYGIENE_SERVICES_PATTERN);

export const SystemInventoryBrowserExtensionsStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(
    SOM_IT_HYGIENE_BROWSER_EXTENSIONS_PATTERN,
  );
