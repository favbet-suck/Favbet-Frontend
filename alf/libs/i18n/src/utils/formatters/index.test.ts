import { DateTime } from 'luxon';
import { DATE_FORMATS_TYPES } from '../../constants';
import * as detectFormat from '../detectFormat';
import { formatters } from '.';

describe('i18n/date formatters', () => {
  const t = jest.fn();

  it('should set timezone and get the right timestamp', () => {
    const detectFormatMock = jest
      .spyOn(detectFormat, 'detectFormat')
      .mockReturnValue('');
    const now = Date.now();
    const timezone = 'Europe/Minsk';
    const f = formatters(timezone, DATE_FORMATS_TYPES, t);
    const d = f.getDateTime({ date: now });
    expect(detectFormatMock).toHaveBeenCalledTimes(0);
    expect(DateTime.fromMillis(now).setZone(timezone).toMillis()).toBe(
      d.toMillis()
    );
  });

  it('should get DateTime from format', () => {
    const format = 'dd/MM/yyyy';
    const timezone = 'Europe/Minsk';
    const testDate = '04/12/2020';
    const f = formatters(timezone, DATE_FORMATS_TYPES, t);
    const d = f.getDateTime({ date: testDate, format });
    expect(d.toFormat(format)).toBe(testDate);
  });

  it('should not set timezone', () => {
    const timezone = 'Africa/Monrovia'; // UTC-0
    const now = Date.now();
    const f = formatters(timezone, DATE_FORMATS_TYPES, t);
    const d = f.getDateTime({ date: now, withTZ: false });
    expect(DateTime.fromMillis(now).setZone(timezone).toMillis()).toBe(
      d.toMillis()
    );
  });

  it('should accept js date sql date iso date', () => {
    const timezone = 'Europe/Kiev';
    const iso = '2020-12-04T20:39:19.735+02:00';
    const sql = '2020-12-04 20:42:35.298 +02:00';
    const jsDate = new Date();
    const f = formatters(timezone, DATE_FORMATS_TYPES, t);
    const dIso = f.getDateTime({ date: iso });
    const dSql = f.getDateTime({ date: sql });
    const dJs = f.getDateTime({ date: jsDate });
    expect(DateTime.fromISO(iso).setZone(timezone).toISO()).toBe(dIso.toISO());
    expect(DateTime.fromSQL(sql).setZone(timezone).toSQL()).toBe(dSql.toSQL());
    expect(
      DateTime.fromJSDate(jsDate).setZone(timezone).toJSDate().toString()
    ).toBe(dJs.toJSDate().toString());
  });
});
