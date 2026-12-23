import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createPresetRange,
  eventMatchesDateRange,
  formatDateRangeLabel,
  getDateRangeInterval,
  getMarkedRangeDays,
} from '../src/features/search/services/dateRange.ts';

test('creates day and seven-day presets in the selected timezone', () => {
  const now = new Date('2026-06-18T18:00:00.000Z');
  assert.deepEqual(createPresetRange('Today', now, 'Asia/Manila'), {
    startDate: '2026-06-19',
    endDate: '2026-06-19',
  });
  assert.deepEqual(createPresetRange('Tomorrow', now, 'Asia/Manila'), {
    startDate: '2026-06-20',
    endDate: '2026-06-20',
  });
  assert.deepEqual(createPresetRange('Next 7 days', now, 'Asia/Manila'), {
    startDate: '2026-06-19',
    endDate: '2026-06-25',
  });
});

test('This weekend includes Saturday and Sunday in the selected timezone', () => {
  assert.deepEqual(
    createPresetRange('This weekend', new Date('2026-06-15T00:00:00.000Z'), 'Asia/Manila'),
    { startDate: '2026-06-20', endDate: '2026-06-21' },
  );
  assert.deepEqual(
    createPresetRange('This weekend', new Date('2026-06-21T00:00:00.000Z'), 'Asia/Manila'),
    { startDate: '2026-06-20', endDate: '2026-06-21' },
  );
});

test('converts inclusive selected dates into timezone-aware half-open boundaries', () => {
  const interval = getDateRangeInterval(
    { startDate: '2026-03-08', endDate: '2026-03-08' },
    'America/New_York',
  );
  assert.equal(interval.startInclusive.toISOString(), '2026-03-08T05:00:00.000Z');
  assert.equal(interval.endExclusive.toISOString(), '2026-03-09T04:00:00.000Z');
});

test('marks every date in a selected calendar range', () => {
  assert.deepEqual(getMarkedRangeDays({ startDate: '2026-06-20', endDate: '2026-06-22' }), [
    '2026-06-20',
    '2026-06-21',
    '2026-06-22',
  ]);
});

test('date filtering includes overlapping events and excludes expired or boundary-only events', () => {
  const range = { startDate: '2026-06-19', endDate: '2026-06-19' };
  const now = new Date('2026-06-18T08:00:00.000Z');

  assert.equal(
    eventMatchesDateRange(
      '2026-06-18T06:00:00.000Z',
      '2026-06-19T18:00:00.000Z',
      range,
      'Asia/Manila',
      now,
    ),
    true,
  );
  assert.equal(
    eventMatchesDateRange(
      '2026-06-20T16:00:00.000Z',
      '2026-06-20T18:00:00.000Z',
      range,
      'Asia/Manila',
      now,
    ),
    false,
  );
  assert.equal(
    eventMatchesDateRange(
      '2026-06-17T06:00:00.000Z',
      '2026-06-18T07:59:00.000Z',
      null,
      'Asia/Manila',
      now,
    ),
    false,
  );
});

test('date-only labels and calendar marking remain stable across leap day and year boundaries', () => {
  assert.equal(formatDateRangeLabel({ startDate: '2028-02-29', endDate: '2028-02-29' }), 'Feb 29');
  assert.equal(
    formatDateRangeLabel({ startDate: '2026-12-31', endDate: '2027-01-01' }),
    'Dec 31 – Jan 1',
  );
  assert.deepEqual(getMarkedRangeDays({ startDate: '2028-02-28', endDate: '2028-03-01' }), [
    '2028-02-28',
    '2028-02-29',
    '2028-03-01',
  ]);
});
