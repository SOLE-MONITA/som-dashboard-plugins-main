/*
 * Som app - Services related to agents
 * Copyright (C) 2015-2022 Som, Inc.
 *
 * This program is free software; you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation; either version 2 of the License, or
 * (at your option) any later version.
 *
 * Find more information about this on the LICENSE file.
 */
import { SOM_AGENTS_OS_TYPE } from '../../common/constants';
import { Agent } from '../components/endpoints-summary/types';
import { UnsupportedComponents } from '../utils/components-os-support';

export function getAgentOSType(agent?: Agent) {
  if (agent?.os?.uname?.toLowerCase().includes(SOM_AGENTS_OS_TYPE.LINUX)) {
    return SOM_AGENTS_OS_TYPE.LINUX;
  } else if (agent?.os?.platform === SOM_AGENTS_OS_TYPE.WINDOWS) {
    return SOM_AGENTS_OS_TYPE.WINDOWS;
  } else if (agent?.os?.platform === SOM_AGENTS_OS_TYPE.SUNOS) {
    return SOM_AGENTS_OS_TYPE.SUNOS;
  } else if (agent?.os?.platform === SOM_AGENTS_OS_TYPE.DARWIN) {
    return SOM_AGENTS_OS_TYPE.DARWIN;
  } else {
    return SOM_AGENTS_OS_TYPE.OTHERS;
  }
}

export function hasAgentSupportModule(agent, component) {
  const agentOSType = getAgentOSType(agent);
  return !UnsupportedComponents[agentOSType].includes(component);
}
