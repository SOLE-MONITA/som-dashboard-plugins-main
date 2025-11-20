import { getTemplateForIndexPattern } from './templates';

const templates = [
  {
    name: 'som',
    index_patterns: '[som-alerts-4.x-*, som-archives-4.x-*]',
    order: '0',
    version: '1',
    composed_of: '',
  },
  {
    name: 'som-agent',
    index_patterns: '[som-monitoring-*]',
    order: '0',
    version: null,
    composed_of: '',
  },
  {
    name: 'som-statistics',
    index_patterns: '[som-statistics-*]',
    order: '0',
    version: null,
    composed_of: '',
  },
];

describe('getTemplateForIndexPattern', () => {
  it.each`
    indexPatternTitle    | templateNameFound
    ${'custom-alerts-*'} | ${[]}
    ${'som-alerts-*'}  | ${['som']}
    ${'som-alerts-'}   | ${['som']}
  `(
    `indexPatternTitle: $indexPatternTitle`,
    ({ indexPatternTitle, templateNameFound }) => {
      expect(
        getTemplateForIndexPattern(indexPatternTitle, templates).map(
          ({ name }) => name,
        ),
      ).toEqual(templateNameFound);
    },
  );
});
