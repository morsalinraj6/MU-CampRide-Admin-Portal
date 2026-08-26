# Metropolitan University Camp Ride Admin Portal

**FUNCTIONAL UPDATE: v6.0.0**

**UPDATED VERSION: v5.0.0**

## Brand
**MU CampRide Admin**

## Important: JUnit vs Jest
This project is **JavaScript**, so Java's **JUnit cannot test this code directly**.  
The correct JavaScript unit-testing framework used here is **Jest**.

This project includes:
- Jest Unit Tests
- Jest Parameterized Tests using `test.each()`
- Jest Mock Tests using `jest.mock()` and `jest.fn()`
- API Route Tests
- React Component Tests
- Coverage Thresholds

## Exactly 5 required Design Patterns used in actual application flow

### 1. Singleton Pattern
File: `lib/patterns/singleton/SupabaseSingleton.js`

Used by:
- `lib/supabaseClient.js`
- every service

Problem solved:
Only one Supabase client should be created and reused.

```mermaid
classDiagram
class SupabaseSingleton {
  -instance
  +getInstance()
  +reset()
}
class PassengerService
class DriverService
class RideService
class PaymentService
class ComplaintService
PassengerService --> SupabaseSingleton
DriverService --> SupabaseSingleton
RideService --> SupabaseSingleton
PaymentService --> SupabaseSingleton
ComplaintService --> SupabaseSingleton
```

### 2. Facade Pattern
File: `lib/patterns/facade/CampRideFacade.js`

Used by:
- `components/AdminPortal.js`

Problem solved:
Dashboard needs data from passengers, drivers, rides, payments and complaints. The Facade hides all those service calls behind one `getDashboardData()` method.

```mermaid
classDiagram
class CampRideFacade {
  +getDashboardData()
}
class PassengerService
class DriverService
class RideService
class PaymentService
class ComplaintService
CampRideFacade --> PassengerService
CampRideFacade --> DriverService
CampRideFacade --> RideService
CampRideFacade --> PaymentService
CampRideFacade --> ComplaintService
```

### 3. Strategy Pattern
File: `lib/patterns/strategy/FareStrategy.js`

Used by:
- System Settings fare calculator UI
- `app/api/fare/route.js`

Problem solved:
CampRide can switch between Standard Fare and Surge Fare without changing the caller.

```mermaid
classDiagram
class FareStrategy {
  +calculate()
}
class StandardFareStrategy
class SurgeFareStrategy
class FareCalculator {
  -strategy
  +setStrategy()
  +calculate()
}
FareStrategy <|-- StandardFareStrategy
FareStrategy <|-- SurgeFareStrategy
FareCalculator o-- FareStrategy
```

### 4. Factory Method Pattern
File: `lib/patterns/factory/ReportFactory.js`

Used by:
- Reports & Analytics UI
- `app/api/reports/route.js`

Problem solved:
Different reports are created through one factory instead of directly creating concrete report classes in the UI.

```mermaid
classDiagram
class ReportFactory {
  +create(type,rows)
}
class DailyRideReport
class RevenueReport
class DriverPerformanceReport
ReportFactory ..> DailyRideReport
ReportFactory ..> RevenueReport
ReportFactory ..> DriverPerformanceReport
```

### 5. Observer Pattern
File: `lib/patterns/observer/DashboardObserver.js`

Used by:
- `components/AdminPortal.js`
- Supabase Realtime

Problem solved:
When rides, payments or complaints change, events are published and the Admin Portal refreshes without tightly coupling every dashboard widget to Supabase.

```mermaid
classDiagram
class DashboardObserver {
  +subscribe()
  +publish()
}
class SupabaseRealtime
class AdminPortal
SupabaseRealtime --> DashboardObserver
AdminPortal --> DashboardObserver
```

## Extra Pattern
Adapter Pattern:
`lib/patterns/adapter/PaymentAdapter.js`

Provides one common interface for bKash and Nagad APIs.

## Application Modules
1. Admin Authentication
2. Dashboard
3. Passenger Management
4. Driver Management
5. Ride Management
6. Payment Management
7. Complaint Management
8. Reports & Analytics
9. System Settings

## Test Coverage Matrix

| Production File / Group | Unit | Parameterized | Mock | API/Component |
|---|---:|---:|---:|---:|
| SupabaseSingleton | ✅ |  | ✅ createClient |  |
| CampRideFacade | ✅ |  | ✅ injected services |  |
| FareStrategy | ✅ | ✅ |  | ✅ API |
| ReportFactory | ✅ | ✅ |  | ✅ API |
| DashboardObserver | ✅ |  | ✅ event handler |  |
| PaymentAdapter | ✅ |  | ✅ external API |  |
| PassengerService | ✅ via mock |  | ✅ |  |
| DriverService | ✅ via mock |  | ✅ | ✅ API |
| RideService | ✅ via mock |  | ✅ |  |
| PaymentService | ✅ | ✅ refund validation | ✅ |  |
| ComplaintService | ✅ via mock |  | ✅ |  |
| SettingsService | ✅ via mock |  | ✅ |  |
| BrandLogo | ✅ |  |  | ✅ component |
| StatusBadge | ✅ | ✅ |  | ✅ component |
| AdminPortal | ✅ login flow |  | ✅ Supabase/Recharts | ✅ component |

## Test Commands

```bash
npm install
npm test
npm run test:unit
npm run test:mock
npm run test:parameterized
npm run test:api
npm run test:components
npm run test:coverage
```

## Coverage
`jest.config.js` enforces at least:

- 50% lines
- 50% branches
- 50% functions
- 50% statements

## Supabase Setup
Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=YOUR_PROJECT_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_KEY
```

Run:
`supabase/campride.sql`

Create real admin password:
Supabase → Authentication → Users → Add User

## Run
```bash
npm install
npm run dev
```

Open:
`http://localhost:3000`
