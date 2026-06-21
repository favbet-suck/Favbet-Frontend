import { WIDGET_TYPES } from '../../constants';

type Section = {
  type: string;
  id?: string;
  direction?: 'row' | 'column';
  gap?: 's' | 'm' | 'l';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};

type Positions = Partial<Record<string, number>>;

const insertSectionAtPosition = (
  sections: Section[],
  position: number | undefined,
  sectionData: Section
): Section[] => {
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

export const orderCasinoSections = ({
  categories = [],
  positions = {}
}: {
  categories?: Section[];
  positions?: Positions;
}): Section[] => {
  const { providers, themes, realTimeWins, tournament } = positions as {
    providers?: number;
    themes?: number;
    realTimeWins?: number;
    tournament?: number;
  };

  const positionWidgetTypeMap: Record<string, number | undefined> = {
    [WIDGET_TYPES.PROVIDERS]: providers,
    [WIDGET_TYPES.COLLECTIONS]: themes,
    [WIDGET_TYPES.REAL_TIME_WINS]: realTimeWins,
    [WIDGET_TYPES.TOURNAMENTS]: tournament
  };

  const insertions: Array<{ position: number; section: Section }> = [];

  Object.entries(positionWidgetTypeMap).forEach(([key, value]) => {
    if (typeof value === 'number') {
      insertions.push({ position: value, section: { type: key } });
    }
  });

  const orderedSections = insertions.reduce(
    (acc, { position, section }) =>
      insertSectionAtPosition(acc, position, section),
    [...categories]
  );

  return orderedSections;
};
