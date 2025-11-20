/*
 * Som app - Som Constants file
 * Copyright (C) 2015-2022 Som, Inc.
 *
 * This program is free software; you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation; either version 2 of the License, or
 * (at your option) any later version.
 *
 * Find more information about this on the LICENSE file.
 */
import path from 'path';
import { version } from '../package.json';

// Plugin
export const PLUGIN_VERSION = version;
export const PLUGIN_VERSION_SHORT = version.split('.').splice(0, 2).join('.');

// Index patterns - Som alerts
export const SOM_INDEX_TYPE_ALERTS = 'alerts';
export const SOM_ALERTS_PATTERN = 'som-alerts-*';

// Job - Som monitoring
export const SOM_INDEX_TYPE_MONITORING = 'monitoring';
export const SOM_MONITORING_PATTERN = 'som-monitoring*';

// Job - Som statistics
export const SOM_INDEX_TYPE_STATISTICS = 'statistics';
export const SOM_STATISTICS_PATTERN = 'som-statistics*';

// Som vulnerabilities
export const SOM_VULNERABILITIES_PATTERN = 'som-states-vulnerabilities*';
export const SOM_INDEX_TYPE_VULNERABILITIES = 'vulnerabilities';
export const VULNERABILITY_IMPLICIT_CLUSTER_MODE_FILTER = 'som.cluster.name';

// Som states index types
export const SOM_INDEX_TYPE_ARCHIVES = 'archives';
export const SOM_INDEX_TYPE_STATES_VULNERABILITIES = 'states-vulnerabilities';
export const SOM_INDEX_TYPE_STATES_FIM_FILES = 'states-fim-files';
export const SOM_INDEX_TYPE_STATES_FIM_REGISTRIES_KEYS =
  'states-fim-registries-keys';
export const SOM_INDEX_TYPE_STATES_FIM_REGISTRIES_VALUES =
  'states-fim-registries-values';
export const SOM_INDEX_TYPE_STATES_INVENTORY = 'states-inventory';
export const SOM_INDEX_TYPE_STATES_INVENTORY_SYSTEM =
  'states-inventory-system';
export const SOM_INDEX_TYPE_STATES_INVENTORY_HARDWARE =
  'states-inventory-hardware';
export const SOM_INDEX_TYPE_STATES_INVENTORY_NETWORKS =
  'states-inventory-networks';
export const SOM_INDEX_TYPE_STATES_INVENTORY_PACKAGES =
  'states-inventory-packages';
export const SOM_INDEX_TYPE_STATES_INVENTORY_PORTS = 'states-inventory-ports';
export const SOM_INDEX_TYPE_STATES_INVENTORY_PROCESSES =
  'states-inventory-processes';
export const SOM_INDEX_TYPE_STATES_INVENTORY_PROTOCOLS =
  'states-inventory-protocols';
export const SOM_INDEX_TYPE_STATES_INVENTORY_USERS = 'states-inventory-users';
export const SOM_INDEX_TYPE_STATES_INVENTORY_GROUPS =
  'states-inventory-groups';
export const SOM_INDEX_TYPE_STATES_INVENTORY_SERVICES =
  'states-inventory-services';
export const SOM_INDEX_TYPE_STATES_INVENTORY_INTERFACES =
  'states-inventory-interfaces';
export const SOM_INDEX_TYPE_STATES_INVENTORY_HOTFIXES =
  'states-inventory-hotfixes';
export const SOM_INDEX_TYPE_STATES_INVENTORY_BROWSER_EXTENSIONS =
  'states-inventory-browser-extensions';
export const SOM_INDEX_TYPE_STATES_SCA = 'states-sca';
export const SOM_INDEX_TYPE_EVENTS_ACCESS_MANAGEMENT =
  'events-access-management';
export const SOM_INDEX_TYPE_EVENTS_APPLICATIONS = 'events-applications';
export const SOM_INDEX_TYPE_EVENTS_CLOUD_SERVICES = 'events-cloud-services';
export const SOM_INDEX_TYPE_EVENTS_CLOUD_SERVICES_AWS =
  'events-cloud-services-aws';
export const SOM_INDEX_TYPE_EVENTS_CLOUD_SERVICES_AZURE =
  'events-cloud-services-azure';
export const SOM_INDEX_TYPE_EVENTS_CLOUD_SERVICES_GCP =
  'events-cloud-services-gcp';
export const SOM_INDEX_TYPE_EVENTS_NETWORK_ACTIVITY =
  'events-network-activity';
export const SOM_INDEX_TYPE_EVENTS_OTHER = 'events-other';
export const SOM_INDEX_TYPE_EVENTS_SECURITY = 'events-security';
export const SOM_INDEX_TYPE_EVENTS_SYSTEM_ACTIVITY = 'events-system-activity';

// FIM
export const SOM_FIM_PATTERN = 'som-states-fim*';
export const SOM_FIM_FILES_PATTERN = 'som-states-fim-files*';
export const SOM_FIM_REGISTRY_KEYS_PATTERN =
  'som-states-fim-registry-keys*';
export const SOM_FIM_REGISTRY_VALUES_PATTERN =
  'som-states-fim-registry-values*';

// SCA
export const SOM_SCA_PATTERN = 'som-states-sca*';

// System inventory
export const SOM_IT_HYGIENE_PATTERN = 'som-states-inventory*';
export const SOM_IT_HYGIENE_HARDWARE_PATTERN =
  'som-states-inventory-hardware*';
export const SOM_IT_HYGIENE_HOTFIXES_PATTERN =
  'som-states-inventory-hotfixes*';
export const SOM_IT_HYGIENE_INTERFACES_PATTERN =
  'som-states-inventory-interfaces*';
export const SOM_IT_HYGIENE_NETWORKS_PATTERN =
  'som-states-inventory-networks*';
export const SOM_IT_HYGIENE_PACKAGES_PATTERN =
  'som-states-inventory-packages*';
export const SOM_IT_HYGIENE_PORTS_PATTERN = 'som-states-inventory-ports*';
export const SOM_IT_HYGIENE_PROCESSES_PATTERN =
  'som-states-inventory-processes*';
export const SOM_IT_HYGIENE_PROTOCOLS_PATTERN =
  'som-states-inventory-protocols*';
export const SOM_IT_HYGIENE_SYSTEM_PATTERN = 'som-states-inventory-system*';
export const SOM_IT_HYGIENE_USERS_PATTERN = 'som-states-inventory-users*';
export const SOM_IT_HYGIENE_GROUPS_PATTERN = 'som-states-inventory-groups*';
export const SOM_IT_HYGIENE_SERVICES_PATTERN =
  'som-states-inventory-services*';
export const SOM_IT_HYGIENE_BROWSER_EXTENSIONS_PATTERN =
  'som-states-inventory-browser-extensions*';

// Index patterns - Archives
export const SOM_ARCHIVES_PATTERN = 'som-archives*';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_ARCHIVES =
  'index-pattern:archives';

// Index patterns - Events
export const SOM_EVENTS_SYSTEM_ACTIVITY_PATTERN =
  'som-events-v5-system-activity*';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_EVENTS_SYSTEM_ACTIVITY =
  'index-pattern:events-system-activity';
export const SOM_EVENTS_SECURITY_PATTERN = 'som-events-v5-security*';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_EVENTS_SECURITY =
  'index-pattern:events-security';
export const SOM_EVENTS_OTHER_PATTERN = 'som-events-v5-other*';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_EVENTS_OTHER =
  'index-pattern:events-other';
export const SOM_EVENTS_NETWORK_ACTIVITY_PATTERN =
  'som-events-v5-network-activity*';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_EVENTS_NETWORK_ACTIVITY =
  'index-pattern:events-network-activity';
export const SOM_EVENTS_CLOUD_SERVICES_PATTERN =
  'som-events-v5-cloud-services*';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_EVENTS_CLOUD_SERVICES =
  'index-pattern:events-cloud-services';
export const SOM_EVENTS_CLOUD_SERVICES_AWS_PATTERN =
  'som-events-v5-cloud-services-aws*';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_EVENTS_CLOUD_SERVICES_AWS =
  'index-pattern:events-cloud-services-aws';
export const SOM_EVENTS_CLOUD_SERVICES_AZURE_PATTERN =
  'som-events-v5-cloud-services-azure*';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_EVENTS_CLOUD_SERVICES_AZURE =
  'index-pattern:events-cloud-services-azure';
export const SOM_EVENTS_CLOUD_SERVICES_GCP_PATTERN =
  'som-events-v5-cloud-services-gcp*';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_EVENTS_CLOUD_SERVICES_GCP =
  'index-pattern:events-cloud-services-gcp';
export const SOM_EVENTS_APLICATIONS_PATTERN = 'som-events-v5-applications*';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_EVENTS_APLICATIONS =
  'index-pattern:events-applications';
export const SOM_EVENTS_ACCESS_MANAGEMENT_PATTERN =
  'som-events-v5-access-management*';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_EVENTS_ACCESS_MANAGEMENT =
  'index-pattern:events-access-management';

// Time field
export const FIELD_TIMESTAMP = '@timestamp';

// Job - Som initialize
export const SOM_PLUGIN_PLATFORM_TEMPLATE_NAME = 'som-kibana';

export const SOM_SAMPLE_ALERT_PREFIX = 'som-alerts-v5-';
export const SOM_SAMPLE_ALERTS_INDEX_SHARDS = 1;
export const SOM_SAMPLE_ALERTS_INDEX_REPLICAS = 0;
export const SOM_SAMPLE_ALERTS_CATEGORY_SECURITY = 'security';
export const SOM_SAMPLE_ALERTS_CATEGORY_AUDITING_POLICY_MONITORING =
  'auditing-policy-monitoring';
export const SOM_SAMPLE_ALERTS_CATEGORY_THREAT_DETECTION = 'threat-detection';
export const SOM_SAMPLE_FILE_INTEGRITY_MONITORING =
  'file-integrity-monitoring';
export const SOM_SAMPLE_SECURITY_CONFIGURATION_ASSESSMENT =
  'security-configuration-assessment';
export const SOM_SAMPLE_INVENTORY_AGENT = 'som-inventory-agent';
export const SOM_SAMPLE_VULNERABILITIES = 'som-vulnerabilities';
export const SOM_SAMPLE_AGENT_MONITORING = 'agent-monitoring';
export const SOM_SAMPLE_SERVER_STATISTICS = 'server-statistics';
export const SOM_SAMPLE_ALERTS_DEFAULT_NUMBER_DOCUMENTS = 1500;
export const SOM_SETTING_ALERTS_SAMPLE_PREFIX = {
  settingIndexPattern: 'alerts.sample.prefix',
  dataSet: 'som-alerts',
};

export const SOM_SETTING_SCA_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_SCA_PATTERN.replace('*', ''),
  dataSet: 'states-sca',
};
export const SOM_SETTING_FIM_FILES_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_FIM_FILES_PATTERN.replace('*', ''),
  dataSet: 'states-fim-files',
};
export const SOM_SETTING_FIM_REGISTRY_KEYS_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_FIM_REGISTRY_KEYS_PATTERN.replace('*', ''),
  dataSet: 'states-fim-registry-keys',
};
export const SOM_SETTING_FIM_REGISTRY_VALUES_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_FIM_REGISTRY_VALUES_PATTERN.replace('*', ''),
  dataSet: 'states-fim-registry-values',
};
export const SOM_SETTING_INVENTORY_HARDWARE_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_HARDWARE_PATTERN.replace('*', ''),
  dataSet: 'states-inventory-hardware',
};
export const SOM_SETTING_INVENTORY_HOTFIXES_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_HOTFIXES_PATTERN.replace('*', ''),
  dataSet: 'states-inventory-hotfixes',
};
export const SOM_SETTING_INVENTORY_INTERFACES_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_INTERFACES_PATTERN.replace('*', ''),
  dataSet: 'states-inventory-interfaces',
};
export const SOM_SETTING_INVENTORY_PACKAGES_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_PACKAGES_PATTERN.replace('*', ''),
  dataSet: 'states-inventory-packages',
};
export const SOM_SETTING_INVENTORY_PORTS_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_PORTS_PATTERN.replace('*', ''),
  dataSet: 'states-inventory-ports',
};
export const SOM_SETTING_INVENTORY_NETWORKS_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_NETWORKS_PATTERN.replace('*', ''),
  dataSet: 'states-inventory-networks',
};
export const SOM_SETTING_INVENTORY_PROCESSES_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_PROCESSES_PATTERN.replace('*', ''),
  dataSet: 'states-inventory-processes',
};
export const SOM_SETTING_INVENTORY_PROTOCOLS_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_PROTOCOLS_PATTERN.replace('*', ''),
  dataSet: 'states-inventory-protocols',
};
export const SOM_SETTING_INVENTORY_SYSTEM_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_SYSTEM_PATTERN.replace('*', ''),
  dataSet: 'states-inventory-system',
};
export const SOM_SETTING_INVENTORY_GROUPS_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_GROUPS_PATTERN.replace('*', ''),
  dataSet: 'states-inventory-groups',
};
export const SOM_SETTING_INVENTORY_USERS_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_USERS_PATTERN.replace('*', ''),
  dataSet: 'states-inventory-users',
};
export const SOM_SETTING_VULNERABILITIES_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_VULNERABILITIES_PATTERN.replace('*', ''),
  dataSet: 'states-vulnerabilities',
};
export const SOM_SETTING_INVENTORY_SERVICES_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_SERVICES_PATTERN.replace('*', ''),
  dataSet: 'states-inventory-services',
};
export const SOM_SETTING_INVENTORY_BROWSER_EXTENSIONS_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_IT_HYGIENE_BROWSER_EXTENSIONS_PATTERN.replace(
    '*',
    '',
  ),
  dataSet: 'states-inventory-browser-extensions',
};
export const SOM_SETTING_AGENTS_MONITORING_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_MONITORING_PATTERN.replace('*', ''),
  dataSet: 'agents-monitoring',
};
export const SOM_SETTING_SERVER_STATISTICS_SAMPLE_PREFIX = {
  indexPatternPrefix: SOM_STATISTICS_PATTERN.replace('*', ''),
  dataSet: 'server-statistics',
};
export const SOM_SAMPLE_DATA_CATEGORIES_TYPE_DATA = {
  [SOM_SAMPLE_AGENT_MONITORING]: [
    {
      indexPatternPrefix:
        SOM_SETTING_AGENTS_MONITORING_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_AGENTS_MONITORING_SAMPLE_PREFIX.dataSet,
    },
  ],
  [SOM_SAMPLE_ALERTS_CATEGORY_SECURITY]: [
    {
      syscheck: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      aws: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      azure: true,
      count: 1000,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      office: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      gcp: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      authentication: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      ssh: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      apache: true,
      count: 2000,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      web: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      windows: { service_control_manager: true },
      count: 1000,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      github: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
  ],
  [SOM_SAMPLE_ALERTS_CATEGORY_AUDITING_POLICY_MONITORING]: [
    {
      rootcheck: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      audit: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      virustotal: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      yara: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
  ],
  [SOM_SAMPLE_ALERTS_CATEGORY_THREAT_DETECTION]: [
    {
      vulnerabilities: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      docker: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
    {
      mitre: true,
      settingIndexPattern:
        SOM_SETTING_ALERTS_SAMPLE_PREFIX.settingIndexPattern,
      dataSet: SOM_SETTING_ALERTS_SAMPLE_PREFIX.dataSet,
    },
  ],
  [SOM_SAMPLE_FILE_INTEGRITY_MONITORING]: [
    {
      files: true,
      indexPatternPrefix:
        SOM_SETTING_FIM_FILES_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_FIM_FILES_SAMPLE_PREFIX.dataSet,
    },
    {
      indexPatternPrefix:
        SOM_SETTING_FIM_REGISTRY_KEYS_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_FIM_REGISTRY_KEYS_SAMPLE_PREFIX.dataSet,
    },
    {
      indexPatternPrefix:
        SOM_SETTING_FIM_REGISTRY_VALUES_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_FIM_REGISTRY_VALUES_SAMPLE_PREFIX.dataSet,
    },
  ],
  [SOM_SAMPLE_SECURITY_CONFIGURATION_ASSESSMENT]: [
    {
      sca: true,
      indexPatternPrefix: SOM_SETTING_SCA_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_SCA_SAMPLE_PREFIX.dataSet,
    },
  ],
  [SOM_SAMPLE_INVENTORY_AGENT]: [
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_HARDWARE_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_HARDWARE_SAMPLE_PREFIX.dataSet,
    },
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_HOTFIXES_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_HOTFIXES_SAMPLE_PREFIX.dataSet,
    },
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_INTERFACES_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_INTERFACES_SAMPLE_PREFIX.dataSet,
    },
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_NETWORKS_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_NETWORKS_SAMPLE_PREFIX.dataSet,
    },
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_PACKAGES_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_PACKAGES_SAMPLE_PREFIX.dataSet,
    },
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_PORTS_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_PORTS_SAMPLE_PREFIX.dataSet,
    },
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_PROCESSES_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_PROCESSES_SAMPLE_PREFIX.dataSet,
    },
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_PROTOCOLS_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_PROTOCOLS_SAMPLE_PREFIX.dataSet,
    },
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_SYSTEM_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_SYSTEM_SAMPLE_PREFIX.dataSet,
    },
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_USERS_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_USERS_SAMPLE_PREFIX.dataSet,
    },
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_GROUPS_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_GROUPS_SAMPLE_PREFIX.dataSet,
    },
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_SERVICES_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_SERVICES_SAMPLE_PREFIX.dataSet,
    },
    {
      registries: true,
      indexPatternPrefix:
        SOM_SETTING_INVENTORY_BROWSER_EXTENSIONS_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_INVENTORY_BROWSER_EXTENSIONS_SAMPLE_PREFIX.dataSet,
    },
  ],
  [SOM_SAMPLE_SERVER_STATISTICS]: [
    {
      indexPatternPrefix:
        SOM_SETTING_SERVER_STATISTICS_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_SERVER_STATISTICS_SAMPLE_PREFIX.dataSet,
    },
  ],
  [SOM_SAMPLE_VULNERABILITIES]: [
    {
      vulnerabilities: true,
      indexPatternPrefix:
        SOM_SETTING_VULNERABILITIES_SAMPLE_PREFIX.indexPatternPrefix,
      dataSet: SOM_SETTING_VULNERABILITIES_SAMPLE_PREFIX.dataSet,
    },
  ],
};

// Security
export const SOM_SECURITY_PLUGIN_OPENSEARCH_DASHBOARDS_SECURITY =
  'OpenSearch Dashboards Security';

export const SOM_SECURITY_PLUGINS = [
  SOM_SECURITY_PLUGIN_OPENSEARCH_DASHBOARDS_SECURITY,
];

// App configuration
export const SOM_CONFIGURATION_CACHE_TIME = 10000; // time in ms;

// Reserved ids for Users/Role mapping
export const SOM_API_RESERVED_ID_LOWER_THAN = 100;
export const SOM_API_RESERVED_WUI_SECURITY_RULES = [1, 2];

// Queue
export const SOM_QUEUE_CRON_FREQ = '*/15 * * * * *'; // Every 15 seconds

// Som errors
export const SOM_ERROR_DAEMONS_NOT_READY = 'ERROR3099';

// Agents
export enum SOM_AGENTS_OS_TYPE {
  WINDOWS = 'windows',
  LINUX = 'linux',
  SUNOS = 'sunos',
  DARWIN = 'darwin',
  OTHERS = '',
}

export enum SOM_MODULES_ID {
  SECURITY_EVENTS = 'general',
  INTEGRITY_MONITORING = 'fim',
  AMAZON_WEB_SERVICES = 'aws',
  OFFICE_365 = 'office',
  GOOGLE_CLOUD_PLATFORM = 'gcp',
  POLICY_MONITORING = 'pm',
  SECURITY_CONFIGURATION_ASSESSMENT = 'sca',
  AUDITING = 'audit',
  VULNERABILITIES = 'vuls',
  DOCKER = 'docker',
  MITRE_ATTACK = 'mitre',
  PCI_DSS = 'pci',
  HIPAA = 'hipaa',
  NIST_800_53 = 'nist',
  TSC = 'tsc',
  VIRUSTOTAL = 'virustotal',
  GDPR = 'gdpr',
  GITHUB = 'github',
}

export enum SOM_MENU_MANAGEMENT_SECTIONS_ID {
  MANAGEMENT = 'management',
  ADMINISTRATION = 'administration',
  RULESET = 'ruleset',
  RULES = 'rules',
  DECODERS = 'decoders',
  CDB_LISTS = 'lists',
  GROUPS = 'groups',
  CONFIGURATION = 'configuration',
  STATUS_AND_REPORTS = 'statusReports',
  STATUS = 'status',
  CLUSTER = 'monitoring',
  LOGS = 'logs',
  REPORTING = 'reporting',
  STATISTICS = 'statistics',
}

export enum SOM_MENU_TOOLS_SECTIONS_ID {
  API_CONSOLE = 'devTools',
  RULESET_TEST = 'logtest',
}

export enum SOM_MENU_SECURITY_SECTIONS_ID {
  USERS = 'users',
  ROLES = 'roles',
  POLICIES = 'policies',
  ROLES_MAPPING = 'roleMapping',
}

export enum SOM_MENU_SETTINGS_SECTIONS_ID {
  SETTINGS = 'settings',
  API_CONFIGURATION = 'api',
  MODULES = 'modules',
  SAMPLE_DATA = 'sample_data',
  CONFIGURATION = 'configuration',
  LOGS = 'logs',
  MISCELLANEOUS = 'miscellaneous',
  ABOUT = 'about',
}

export const DATA_SOURCE_FILTER_CONTROLLED_EXCLUDE_SERVER =
  'hidden-exclude-server';
export const DATA_SOURCE_FILTER_CONTROLLED_PINNED_AGENT = 'pinned-agent';
export const DATA_SOURCE_FILTER_CONTROLLED_CLUSTER_MANAGER = 'cluster-manager';
export const DATA_SOURCE_FILTER_CONTROLLED_REGULATORY_COMPLIANCE_REQUIREMENT =
  'hidden-regulatory-compliance-requirement';
export const DATA_SOURCE_FILTER_CONTROLLED_PCI_DSS_EXIST = 'pci-dss-exist';
export const DATA_SOURCE_FILTER_CONTROLLED_VULNERABILITIES_RULE_GROUP =
  'vulnerabilities-rule-group';
export const DATA_SOURCE_FILTER_CONTROLLED_OFFICE_365_RULE_GROUP =
  'office-365-rule-group';
export const DATA_SOURCE_FILTER_CONTROLLED_GITHUB_RULE_GROUP =
  'github-rule-group';
export const DATA_SOURCE_FILTER_CONTROLLED_TSC_EXIST = 'tsc-rule-exist';
export const DATA_SOURCE_FILTER_CONTROLLED_NIST_800_53_EXIST =
  'nist-800-53-rule-exist';
export const DATA_SOURCE_FILTER_CONTROLLED_GDPR_EXIST = 'gdpr-rule-exist';
export const DATA_SOURCE_FILTER_CONTROLLED_HIPAA_EXIST = 'hipaa-rule-exist';
export const DATA_SOURCE_FILTER_CONTROLLED_DOCKER_RULE_GROUP =
  'docker-rule-group';
export const DATA_SOURCE_FILTER_CONTROLLED_MITRE_ATTACK_RULE =
  'mitre-attack-rule';
export const DATA_SOURCE_FILTER_CONTROLLED_MITRE_ATTACK_RULE_ID =
  'hidden-mitre-attack-rule-id';
export const DATA_SOURCE_FILTER_CONTROLLED_GOOGLE_CLOUD_RULE_GROUP =
  'gcp-rule-group';
export const DATA_SOURCE_FILTER_CONTROLLED_MALWARE_DETECTION_RULE_GROUP =
  'malware-detection-rule-group';
export const DATA_SOURCE_FILTER_CONTROLLED_AWS_RULE_GROUP = 'aws-rule-group';
export const DATA_SOURCE_FILTER_CONTROLLED_AZURE_RULE_GROUP =
  'azure-rule-group'; // TODO: change this to 'azure-rule-group' if needed when Azure data source is implemented
export const DATA_SOURCE_FILTER_CONTROLLED_FIM_RULE_GROUP = 'fim-rule-group';
export const DATA_SOURCE_FILTER_CONTROLLED_CONFIGURATION_ASSASSMENT_RULE_GROUP =
  'configuration-assessment-rule-group';

// Som links
export const SOM_LINK_GITHUB = 'https://github.com/som';
export const SOM_LINK_GOOGLE_GROUPS =
  'https://groups.google.com/forum/#!forum/som';
export const SOM_LINK_SLACK = 'https://som.com/community/join-us-on-slack';

export const HEALTH_CHECK = 'health-check';

// Health check
export const HEALTH_CHECK_REDIRECTION_TIME = 300; // ms

// Plugin platform settings
// Default timeFilter set by the app
export const SOM_PLUGIN_PLATFORM_SETTING_TIME_FILTER = {
  from: 'now-24h',
  to: 'now',
};
export const PLUGIN_PLATFORM_SETTING_NAME_TIME_FILTER =
  'timepicker:timeDefaults';

// Default maxBuckets set by the app
export const SOM_PLUGIN_PLATFORM_SETTING_MAX_BUCKETS = 200000;
export const PLUGIN_PLATFORM_SETTING_NAME_MAX_BUCKETS = 'timeline:max_buckets';

// Default metaFields set by the app
export const SOM_PLUGIN_PLATFORM_SETTING_METAFIELDS = ['_source', '_index'];
export const PLUGIN_PLATFORM_SETTING_NAME_METAFIELDS = 'metaFields';

// Logger
export const UI_LOGGER_LEVELS = {
  WARNING: 'WARNING',
  INFO: 'INFO',
  ERROR: 'ERROR',
};

export const UI_TOAST_COLOR = {
  SUCCESS: 'success',
  WARNING: 'warning',
  DANGER: 'danger',
};

// Assets
export const ASSETS_BASE_URL_PREFIX = '/plugins/som/assets/';
export const ASSETS_PUBLIC_URL = '/plugins/som/public/assets/';

// Reports
export const REPORTS_LOGO_IMAGE_ASSETS_RELATIVE_PATH =
  'images/logo_reports.png';
export const REPORTS_PRIMARY_COLOR = '#256BD1';
export const REPORTS_PAGE_FOOTER_TEXT = 'Copyright © Som, Inc.';
export const REPORTS_PAGE_HEADER_TEXT = 'info@som.com\nhttps://som.com';

// Plugin platform
export const PLUGIN_PLATFORM_NAME = 'dashboard';
export const PLUGIN_PLATFORM_INSTALLATION_USER = 'som-dashboard';
export const PLUGIN_PLATFORM_INSTALLATION_USER_GROUP = 'som-dashboard';
export const PLUGIN_PLATFORM_SOM_DOCUMENTATION_URL_PATH_UPGRADE_PLATFORM =
  'upgrade-guide';
export const PLUGIN_PLATFORM_SOM_DOCUMENTATION_URL_PATH_TROUBLESHOOTING =
  'user-manual/som-dashboard/troubleshooting.html';
export const PLUGIN_PLATFORM_SOM_DOCUMENTATION_URL_PATH_APP_CONFIGURATION =
  'user-manual/som-dashboard/settings.html';

export const PLUGIN_PLATFORM_REQUEST_HEADERS = {
  'osd-xsrf': 'kibana',
};

// Plugin app
export const PLUGIN_APP_NAME = 'dashboard';

// UI
export const UI_COLOR_STATUS = {
  success: '#007871',
  danger: '#BD271E',
  warning: '#FEC514',
  disabled: '#646A77',
  info: '#6092C0',
  default: '#000000',
  failed: '#CC5642',
  notApplicable: '#B9A888',
} as const;

export const API_NAME_AGENT_STATUS = {
  ACTIVE: 'active',
  DISCONNECTED: 'disconnected',
  PENDING: 'pending',
  NEVER_CONNECTED: 'never_connected',
} as const;

export const UI_COLOR_AGENT_STATUS = {
  [API_NAME_AGENT_STATUS.ACTIVE]: UI_COLOR_STATUS.success,
  [API_NAME_AGENT_STATUS.DISCONNECTED]: UI_COLOR_STATUS.danger,
  [API_NAME_AGENT_STATUS.PENDING]: UI_COLOR_STATUS.warning,
  [API_NAME_AGENT_STATUS.NEVER_CONNECTED]: UI_COLOR_STATUS.disabled,
  default: UI_COLOR_STATUS.default,
} as const;

export const UI_LABEL_NAME_AGENT_STATUS = {
  [API_NAME_AGENT_STATUS.ACTIVE]: 'Active',
  [API_NAME_AGENT_STATUS.DISCONNECTED]: 'Disconnected',
  [API_NAME_AGENT_STATUS.PENDING]: 'Pending',
  [API_NAME_AGENT_STATUS.NEVER_CONNECTED]: 'Never connected',
  default: 'Unknown',
} as const;

export const UI_ORDER_AGENT_STATUS = [
  API_NAME_AGENT_STATUS.ACTIVE,
  API_NAME_AGENT_STATUS.DISCONNECTED,
  API_NAME_AGENT_STATUS.PENDING,
  API_NAME_AGENT_STATUS.NEVER_CONNECTED,
];

export const AGENT_SYNCED_STATUS = {
  SYNCED: 'synced',
  NOT_SYNCED: 'not synced',
};

// The status code can be seen here https://github.com/som/som/blob/686068a1f05d806b2e3b3d633a765320ae7ae114/src/som_db/wdb.h#L55-L61

export const AGENT_STATUS_CODE = [
  {
    STATUS_CODE: 0,
    STATUS_DESCRIPTION: 'Agent is connected',
  },
  {
    STATUS_CODE: 1,
    STATUS_DESCRIPTION: 'Invalid agent version',
  },
  {
    STATUS_CODE: 2,
    STATUS_DESCRIPTION: 'Error retrieving version',
  },
  {
    STATUS_CODE: 3,
    STATUS_DESCRIPTION: 'Shutdown message received',
  },
  {
    STATUS_CODE: 4,
    STATUS_DESCRIPTION: 'Disconnected because no keepalive received',
  },
  {
    STATUS_CODE: 5,
    STATUS_DESCRIPTION: 'Connection reset by manager',
  },
];

export const API_NAME_TASK_STATUS = {
  DONE: 'Done',
  IN_PROGRESS: 'In progress',
  FAILED: 'Failed',
  TIMEOUT: 'Timeout',
} as const;

export const UI_TASK_STATUS = [
  API_NAME_TASK_STATUS.DONE,
  API_NAME_TASK_STATUS.IN_PROGRESS,
  API_NAME_TASK_STATUS.FAILED,
  API_NAME_TASK_STATUS.TIMEOUT,
];

export const UI_TASK_STATUS_COLORS = {
  [API_NAME_TASK_STATUS.DONE]: 'success',
  [API_NAME_TASK_STATUS.IN_PROGRESS]: 'warning',
  [API_NAME_TASK_STATUS.FAILED]: 'danger',
  [API_NAME_TASK_STATUS.TIMEOUT]: 'subdued',
};

// Documentation
export const DOCUMENTATION_WEB_BASE_URL = 'https://documentation.som.com';

// Default Elasticsearch user name context
export const ELASTIC_NAME = 'elastic';

// Default Som indexer name
export const SOM_INDEXER_NAME = 'indexer';

// Not timeFieldName on index pattern
export const NOT_TIME_FIELD_NAME_INDEX_PATTERN =
  'not_time_field_name_index_pattern';

// Customization
export const CUSTOMIZATION_ENDPOINT_PAYLOAD_UPLOAD_CUSTOM_FILE_MAXIMUM_BYTES = 1048576;

export enum EpluginSettingType {
  text = 'text',
  textarea = 'textarea',
  switch = 'switch',
  number = 'number',
  editor = 'editor',
  select = 'select',
  filepicker = 'filepicker',
  password = 'password',
  arrayOf = 'arrayOf',
  custom = 'custom',
}

export enum HTTP_STATUS_CODES {
  CONTINUE = 100,
  SWITCHING_PROTOCOLS = 101,
  PROCESSING = 102,
  OK = 200,
  CREATED = 201,
  ACCEPTED = 202,
  NON_AUTHORITATIVE_INFORMATION = 203,
  NO_CONTENT = 204,
  RESET_CONTENT = 205,
  PARTIAL_CONTENT = 206,
  MULTI_STATUS = 207,
  MULTIPLE_CHOICES = 300,
  MOVED_PERMANENTLY = 301,
  MOVED_TEMPORARILY = 302,
  SEE_OTHER = 303,
  NOT_MODIFIED = 304,
  USE_PROXY = 305,
  TEMPORARY_REDIRECT = 307,
  PERMANENT_REDIRECT = 308,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  PAYMENT_REQUIRED = 402,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  METHOD_NOT_ALLOWED = 405,
  NOT_ACCEPTABLE = 406,
  PROXY_AUTHENTICATION_REQUIRED = 407,
  REQUEST_TIMEOUT = 408,
  CONFLICT = 409,
  GONE = 410,
  LENGTH_REQUIRED = 411,
  PRECONDITION_FAILED = 412,
  REQUEST_TOO_LONG = 413,
  REQUEST_URI_TOO_LONG = 414,
  UNSUPPORTED_MEDIA_TYPE = 415,
  REQUESTED_RANGE_NOT_SATISFIABLE = 416,
  EXPECTATION_FAILED = 417,
  IM_A_TEAPOT = 418,
  INSUFFICIENT_SPACE_ON_RESOURCE = 419,
  METHOD_FAILURE = 420,
  MISDIRECTED_REQUEST = 421,
  UNPROCESSABLE_ENTITY = 422,
  LOCKED = 423,
  FAILED_DEPENDENCY = 424,
  PRECONDITION_REQUIRED = 428,
  TOO_MANY_REQUESTS = 429,
  REQUEST_HEADER_FIELDS_TOO_LARGE = 431,
  UNAVAILABLE_FOR_LEGAL_REASONS = 451,
  INTERNAL_SERVER_ERROR = 500,
  NOT_IMPLEMENTED = 501,
  BAD_GATEWAY = 502,
  SERVICE_UNAVAILABLE = 503,
  GATEWAY_TIMEOUT = 504,
  HTTP_VERSION_NOT_SUPPORTED = 505,
  INSUFFICIENT_STORAGE = 507,
  NETWORK_AUTHENTICATION_REQUIRED = 511,
}

// Search bar

// This limits the results in the API request
export const SEARCH_BAR_WQL_VALUE_SUGGESTIONS_COUNT = 30;
// This limits the suggestions for the token of type value displayed in the search bar
export const SEARCH_BAR_WQL_VALUE_SUGGESTIONS_DISPLAY_COUNT = 10;
/* Time in milliseconds to debounce the analysis of search bar. This mitigates some problems related
to changes running in parallel */
export const SEARCH_BAR_DEBOUNCE_UPDATE_TIME = 400;

// ID used to refer the createOsdUrlStateStorage state
export const OSD_URL_STATE_STORAGE_ID = 'state:storeInSessionStorage';

export const APP_STATE_URL_KEY = '_a';
export const GLOBAL_STATE_URL_KEY = '_g';

export enum FilterStateStore {
  APP_STATE = 'appState',
  GLOBAL_STATE = 'globalState',
}

export const SUPPORTED_LANGUAGES = {
  DQL: 'kuery',
  LUCENE: 'lucene',
} as const;

export const SUPPORTED_LANGUAGES_ARRAY = Object.values(SUPPORTED_LANGUAGES);

// Health check
export const HEALTH_CHECK_TASK_INDEX_PATTERN_ALERTS = 'index-pattern:alerts';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_VULNERABILITIES_STATES =
  'index-pattern:states-vulnerabilities';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_AGENTS_MONITORING =
  'index-pattern:monitoring';
export const HEALTH_CHECK_TASK_INDEX_PATTERN_SERVER_STATISTICS =
  'index-pattern:statistics';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_STATES =
  'index-pattern:states-inventory';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_GROUPS_STATES =
  'index-pattern:states-inventory-groups';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_HARDWARE_STATES =
  'index-pattern:states-inventory-hardware';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_HOTFIXES_STATES =
  'index-pattern:states-inventory-hotfixes';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_INTERFACES_STATES =
  'index-pattern:states-inventory-interfaces';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_NETWORKS_STATES =
  'index-pattern:states-inventory-networks';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_PACKAGES_STATES =
  'index-pattern:states-inventory-packages';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_PORTS_STATES =
  'index-pattern:states-inventory-ports';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_PROCESSES_STATES =
  'index-pattern:states-inventory-processes';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_PROTOCOLS_STATES =
  'index-pattern:states-inventory-protocols';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_SYSTEM_STATES =
  'index-pattern:states-inventory-system';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_USERS_STATES =
  'index-pattern:states-inventory-users';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_SERVICES_STATES =
  'index-pattern:states-inventory-services';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_IT_HYGIENE_BROWSER_EXTENSIONS_STATES =
  'index-pattern:states-inventory-browser-extensions';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_FIM_FILES_STATES =
  'index-pattern:states-fim-files';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_FIM_REGISTRY_STATES =
  'index-pattern:states-fim-registry-keys';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_FIM_REGISTRY_VALUES_STATES =
  'index-pattern:states-fim-registry-values';

export const HEALTH_CHECK_TASK_INDEX_PATTERN_SCA_STATES =
  'index-pattern:states-sca';

export const INDEX_PATTERN_ALERTS_REQUIRED_FIELDS = [
  FIELD_TIMESTAMP,
  'rule.id',
  'som.decoders',
  'som.cluster.node',
  'agent.id',
];
