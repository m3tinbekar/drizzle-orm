import { describe, expect, it } from 'vitest';
import { getTableConfig, interval, pgTable } from '~/pg-core/index.ts';

describe('pg interval getSQLType', () => {
	const table = pgTable('durations', {
		plain: interval(),
		zero: interval({ precision: 0 }),
		three: interval({ precision: 3 }),
		fieldsZero: interval({ fields: 'day to second', precision: 0 }),
		fieldsOnly: interval({ fields: 'day' }),
	});
	const sqlTypes = Object.fromEntries(getTableConfig(table).columns.map((c) => [c.name, c.getSQLType()]));

	it('omits the precision when it is not set', () => {
		expect(sqlTypes['plain']).toBe('interval');
		expect(sqlTypes['fieldsOnly']).toBe('interval day');
	});

	it('keeps an explicit precision of zero', () => {
		expect(sqlTypes['zero']).toBe('interval(0)');
		expect(sqlTypes['fieldsZero']).toBe('interval day to second(0)');
	});

	it('keeps a non-zero precision', () => {
		expect(sqlTypes['three']).toBe('interval(3)');
	});
});
