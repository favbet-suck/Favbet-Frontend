import { WIDGET_TYPES } from '@namespace/games';
import { SECTION_TYPES } from '../../../../../../constants';

const insertSectionAtPosition = (sections, position, sectionData) => {
  if (typeof position !== 'number') {
    return sections;
  }

  sections.splice(position, 0, {
    ...sectionData,
    id: sectionData.type,
    direction: 'row',
    gap: 's'
  });

  return sections;
};

export const useOrderedSections = ({ categories, positions }) => {
  const { providers, themes } = positions;

  const insertions = [
    { position: providers, section: { type: SECTION_TYPES.PROVIDERS } },
    { position: themes, section: { type: WIDGET_TYPES.COLLECTIONS } }
  ];

  const orderedSections = insertions.reduce(
    (acc, { position, section }) =>
      insertSectionAtPosition(acc, position, section),
    [...categories]
  );

  return orderedSections;
};
