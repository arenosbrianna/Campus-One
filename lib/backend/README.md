# Campus One Backend Layer

This folder keeps the registration backend API-first and service-oriented.

- `store.ts` is the local JSON backing store used for the prototype database.
- `modules/*/dto.ts` defines request payload contracts.
- `modules/*/interfaces.ts` defines service and response contracts.
- `modules/*/service.ts` owns business behavior for each bounded service area.
- `app/api/**/route.ts` files act as thin API controllers and call services.

Collections are intentionally independent and linked through API calls rather than database foreign keys, matching the Campus One microservices direction where applicant, student, alumni, admin, and registration services can stand alone.
