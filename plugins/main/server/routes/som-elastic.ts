/*
 * Som app - Module for Som-Elastic routes
 * Copyright (C) 2015-2022 Som, Inc.
 *
 * This program is free software; you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation; either version 2 of the License, or
 * (at your option) any later version.
 *
 * Find more information about this on the LICENSE file.
 */
import { SomElasticCtrl } from '../controllers';
import { IRouter } from 'opensearch_dashboards/server';
import { schema } from '@osd/config-schema';
import {
  SOM_SAMPLE_AGENT_MONITORING,
  SOM_SAMPLE_ALERTS_CATEGORY_SECURITY,
  SOM_SAMPLE_ALERTS_CATEGORY_AUDITING_POLICY_MONITORING,
  SOM_SAMPLE_ALERTS_CATEGORY_THREAT_DETECTION,
  SOM_SAMPLE_FILE_INTEGRITY_MONITORING,
  SOM_SAMPLE_INVENTORY_AGENT,
  SOM_SAMPLE_SERVER_STATISTICS,
  SOM_SAMPLE_VULNERABILITIES,
  SOM_SAMPLE_SECURITY_CONFIGURATION_ASSESSMENT,
} from '../../common/constants';

export function SomElasticRoutes(router: IRouter) {
  const ctrl = new SomElasticCtrl();
  const schemaSampleAlertsCategories = schema.oneOf(
    [
      SOM_SAMPLE_AGENT_MONITORING,
      SOM_SAMPLE_ALERTS_CATEGORY_SECURITY,
      SOM_SAMPLE_ALERTS_CATEGORY_AUDITING_POLICY_MONITORING,
      SOM_SAMPLE_ALERTS_CATEGORY_THREAT_DETECTION,
      SOM_SAMPLE_FILE_INTEGRITY_MONITORING,
      SOM_SAMPLE_INVENTORY_AGENT,
      SOM_SAMPLE_SERVER_STATISTICS,
      SOM_SAMPLE_VULNERABILITIES,
      SOM_SAMPLE_SECURITY_CONFIGURATION_ASSESSMENT,
    ].map(category => schema.literal(category)),
  );

  // Endpoints
  router.get(
    {
      path: '/elastic/security/current-platform',
      validate: false,
    },
    async (context, request, response) =>
      ctrl.getCurrentPlatform(context, request, response),
  );

  router.get(
    {
      path: '/elastic/template/{pattern}',
      validate: {
        params: schema.object({
          pattern: schema.string(),
        }),
      },
    },
    async (context, request, response) =>
      ctrl.getTemplate(context, request, response),
  );

  // TODO: this seems to be deprecated in 4.9 so it could be removed
  router.get(
    {
      path: '/elastic/top/{mode}/{cluster}/{field}/{pattern}',
      validate: {
        params: schema.object({
          mode: schema.string(),
          cluster: schema.string(),
          field: schema.string(),
          pattern: schema.string(),
        }),
        query: schema.object({
          agentsList: schema.string(),
        }),
      },
    },
    async (context, request, response) =>
      ctrl.getFieldTop(context, request, response),
  );

  router.get(
    {
      path: '/indexer/sampledata/{category}',
      validate: {
        params: schema.object({
          category: schemaSampleAlertsCategories,
        }),
      },
    },
    async (context, request, response) =>
      ctrl.haveSampleDataOfCategory(context, request, response),
  );

  router.post(
    {
      path: '/indexer/sampledata/{category}',
      validate: {
        params: schema.object({
          category: schemaSampleAlertsCategories,
        }),
        body: schema.any(),
      },
    },
    async (context, request, response) =>
      ctrl.createSampleData(context, request, response),
  );

  router.delete(
    {
      path: '/indexer/sampledata/{category}',
      validate: {
        params: schema.object({
          category: schemaSampleAlertsCategories,
        }),
      },
    },
    async (context, request, response) =>
      ctrl.deleteSampleData(context, request, response),
  );

  router.post(
    {
      path: '/elastic/alerts',
      validate: {
        body: schema.any(),
      },
    },
    async (context, request, response) =>
      ctrl.alerts(context, request, response),
  );
}
