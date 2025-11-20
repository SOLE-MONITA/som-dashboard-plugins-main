/*
 * Som app
 *
 * Copyright (C) 2015-2022 Som, Inc.
 *
 * This program is free software; you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation; either version 2 of the License, or
 * (at your option) any later version.
 *
 * Find more information about this on the LICENSE file.
 */

import { WzSecurityOpenSearchDashboardsSecurity } from './wz-security-opensearch-dashboards-security';

jest.mock('./generic-request', () => ({
  GenericRequest: {
    request: (method, path) => {
      return {
        data: {
          data: {
            som: {
              hash: '',
              reserved: true,
              hidden: false,
              backend_roles: ['admin'],
              attributes: {email: 'som@email.com', full_name: 'som surname'},
              description: 'admin user',
              opendistro_security_roles: [],
              static: false,
            },
          },
        },
      };
    },
  },
}));
describe('Som Internal Users', () => {
  it('Should return the ODFE internal users', async () => {
    const users = await WzSecurityOpenSearchDashboardsSecurity.getUsers();
    const expected_result = [
        { username: 'som', email: 'som@email.com', full_name: 'som surname', roles: [] },
      ];
    expect(users).toEqual(expected_result);
  });
});
