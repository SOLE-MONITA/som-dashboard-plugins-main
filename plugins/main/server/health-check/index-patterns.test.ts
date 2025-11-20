import { ensureIndexPatternHasTemplate } from './index-patterns';

const mockContext = () => ({
  logger: {
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  },
  services: {
    core: {
      opensearch: {
        client: {
          asInternalUser: {
            cat: {
              templates: () => {
                return {
                  body: [
                    {
                      name: 'som',
                      index_patterns:
                        '[som-alerts-5.x-*, som-archives-5.x-*]',
                      order: '0',
                      version: '1',
                      composed_of: '',
                    },
                    {
                      name: 'som-agent',
                      index_patterns: '[som-monitoring*]',
                      order: '0',
                      version: null,
                      composed_of: '',
                    },
                    {
                      name: 'som-statistics',
                      index_patterns: '[som-statistics*]',
                      order: '0',
                      version: null,
                      composed_of: '',
                    },
                  ],
                };
              },
            },
          },
        },
      },
    },
  },
});

describe('getTemplateForIndexPattern', () => {
  it.each`
    indexPatternTitle          | templateFound | templatesNameFound
    ${'custom-alerts-*'}       | ${false}      | ${'Template was not found for [custom-alerts-*]'}
    ${'custom-som-alerts-*'} | ${false}      | ${'Template was not found for [custom-som-alerts-*]'}
    ${'som-alerts-5.x-t*'}   | ${true}       | ${['som']}
    ${'som-alerts-5.x-*'}    | ${true}       | ${['som']}
    ${'som-alerts-5.x*'}     | ${true}       | ${['som']}
    ${'som-alerts-5.*'}      | ${true}       | ${['som']}
    ${'som-alerts-5*'}       | ${true}       | ${['som']}
    ${'som-alerts-*'}        | ${true}       | ${['som']}
    ${'som-alerts-'}         | ${true}       | ${['som']}
    ${'som-alerts'}          | ${true}       | ${['som']}
    ${'som-al'}              | ${true}       | ${['som']}
    ${'som-a'}               | ${true}       | ${['som']}
  `(
    `indexPatternTitle: $indexPatternTitle`,
    async ({ indexPatternTitle, templateFound, templatesNameFound }) => {
      if (!templateFound) {
        expect(() =>
          ensureIndexPatternHasTemplate(mockContext(), indexPatternTitle),
        ).rejects.toThrow(templatesNameFound);
      } else {
        expect(
          (
            await ensureIndexPatternHasTemplate(
              mockContext(),
              indexPatternTitle,
            )
          ).map(({ name }) => name),
        ).toEqual(templatesNameFound);
      }
    },
  );
});
