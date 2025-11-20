/*
 * Som app - Module for Som-API routes
 * Copyright (C) 2015-2022 Som, Inc.
 *
 * This program is free software; you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation; either version 2 of the License, or
 * (at your option) any later version.
 *
 * Find more information about this on the LICENSE file.
 */
import { SomHostsCtrl } from '../controllers';
import { IRouter } from 'opensearch_dashboards/server';

export function SomHostsRoutes(router: IRouter, services) {
  const ctrl = new SomHostsCtrl();

  // Get Som-API entries list (Multimanager) from elasticsearch index
  router.get(
    {
      path: '/hosts/apis',
      validate: false,
    },
    async (context, request, response) =>
      ctrl.getHostsEntries(context, request, response),
  );
}
