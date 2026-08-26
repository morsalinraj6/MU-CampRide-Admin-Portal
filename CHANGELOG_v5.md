# MU CampRide Admin — Updated v5

This ZIP is intentionally saved under a NEW filename to avoid an older cached download.

## Verification markers
- `package.json` version is `5.0.0`
- `VERSION.txt` exists
- `CHANGELOG_v5.md` exists
- `TEST_MATRIX_v5.md` exists

## Required patterns
1. Singleton — `lib/patterns/singleton/SupabaseSingleton.js`
2. Facade — `lib/patterns/facade/CampRideFacade.js`
3. Strategy — `lib/patterns/strategy/FareStrategy.js`
4. Factory Method — `lib/patterns/factory/ReportFactory.js`
5. Observer — `lib/patterns/observer/DashboardObserver.js`

Extra:
- Adapter — `lib/patterns/adapter/PaymentAdapter.js`

## Testing
- Unit tests
- Parameterized tests using `test.each`
- Mock tests using `jest.mock` and `jest.fn`
- API tests
- Component tests
- Coverage configuration
