/*
 * Som app - Resolve function to parse configuration file
 * Copyright (C) 2015-2022 Som, Inc.
 *
 * This program is free software; you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation; either version 2 of the License, or
 * (at your option) any later version.
 *
 * Find more information about this on the LICENSE file.
 */

import { getSomCorePlugin } from '../../kibana-services';
import { GenericRequest } from '../../react-services';

export async function getWzConfig(somConfig) {
  try {
    const defaultConfig = await getSomCorePlugin().configuration.get();

    try {
      const config = await GenericRequest.request(
        'GET',
        '/utils/configuration',
        {},
      );

      if (!config || !config.data || !config.data.data) {
        throw new Error('No config available');
      }

      const ymlContent = config.data.data;

      if (
        typeof ymlContent === 'object' &&
        (Object.keys(ymlContent) || []).length
      ) {
        // Replace default values with custom values from configuration file
        for (const key in ymlContent) {
          defaultConfig[key] = ymlContent[key];
        }
      }

      somConfig.setConfig(defaultConfig);
    } catch (error) {
      somConfig.setConfig(defaultConfig);
      console.log('Error getting configuration, using default values.'); // eslint-disable-line
      console.log(error.message || error); // eslint-disable-line
    }
    return defaultConfig;
  } catch (error) {
    console.error(error);
  }
}
