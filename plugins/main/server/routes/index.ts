import { IRouter } from 'opensearch_dashboards/server';
import { SomApiRoutes } from './som-api';
import { SomElasticRoutes } from './som-elastic';
import { SomHostsRoutes } from './som-hosts';
import { SomUtilsRoutes, UiLogsRoutes } from './som-utils';
import { SomReportingRoutes } from './som-reporting';

export const setupRoutes = (router: IRouter, services) => {
  SomApiRoutes(router, services);
  SomElasticRoutes(router, services);
  SomHostsRoutes(router, services);
  SomUtilsRoutes(router, services);
  SomReportingRoutes(router, services);
  UiLogsRoutes(router, services);
};
