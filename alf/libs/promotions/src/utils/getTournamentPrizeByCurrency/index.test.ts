import { SettingsPerCurrency } from '../types';
import { getTournamentPrizeByCurrency } from './index';

describe('getTournamentPrizeByCurrency', () => {
  const settingsPerCurrency: SettingsPerCurrency[] = [
    {
      currency: 'USD',
      tournamentPrize: '1000',
      descriptionSnippetId: 'sampleId',
      desktop: {
        imagesPerLanguage: []
      }
    },
    {
      currency: 'EUR',
      tournamentPrize: '2000',
      descriptionSnippetId: 'sampleId2',
      desktop: {
        imagesPerLanguage: []
      }
    }
  ];

  it('Should return tournament prize for the given currency', () => {
    const result = getTournamentPrizeByCurrency(settingsPerCurrency, 'USD');
    expect(result).toEqual({
      tournamentPrize: '1000',
      tournamentCurrency: 'USD',
      descriptionTranslationKey: ''
    });
  });

  it('Should return tournament prize for the first currency if the given currency is not found', () => {
    const result = getTournamentPrizeByCurrency(settingsPerCurrency, 'GBP');
    expect(result).toEqual({
      tournamentPrize: '1000',
      tournamentCurrency: 'USD',
      descriptionTranslationKey: ''
    });
  });

  it('Should return default values if tournamentPrize or currency is undefined', () => {
    const settingsWithUndefinedValues: SettingsPerCurrency[] = [
      {
        currency: 'USD',
        tournamentPrize: undefined,
        descriptionSnippetId: 'sampleId',
        desktop: {
          imagesPerLanguage: []
        }
      }
    ];
    const result = getTournamentPrizeByCurrency(
      settingsWithUndefinedValues,
      'USD'
    );
    expect(result).toEqual({
      tournamentPrize: '',
      tournamentCurrency: 'USD',
      descriptionTranslationKey: ''
    });
  });

  it('Should return descriptionTranslationKey when it has a value', () => {
    const settingsWithTranslationKey: SettingsPerCurrency[] = [
      {
        currency: 'USD',
        tournamentPrize: '1000',
        descriptionSnippetId: 'sampleId',
        descriptionTranslationKey: 'tournament.prize.description',
        desktop: {
          imagesPerLanguage: []
        }
      }
    ];
    const result = getTournamentPrizeByCurrency(
      settingsWithTranslationKey,
      'USD'
    );
    expect(result).toEqual({
      tournamentPrize: '1000',
      tournamentCurrency: 'USD',
      descriptionTranslationKey: 'tournament.prize.description'
    });
  });
});
