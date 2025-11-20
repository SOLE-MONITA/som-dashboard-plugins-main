import {
  SOM_FIM_FILES_PATTERN,
  SOM_FIM_REGISTRY_KEYS_PATTERN,
  SOM_FIM_REGISTRY_VALUES_PATTERN,
} from '../../../../../../common/constants';
import { createPatternDataSourceRepositoryUseValue } from '../pattern-data-source-repository-use-setting-value';

export const FIMFilesStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_FIM_FILES_PATTERN);

export const FIMRegistryKeysStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_FIM_REGISTRY_KEYS_PATTERN);

export const FIMRegistryValuesStatesDataSourceRepository =
  createPatternDataSourceRepositoryUseValue(SOM_FIM_REGISTRY_VALUES_PATTERN);
