// import * as Sentry from "@sentry/node";

// Sentry.init({
//   dsn: "https://6e1409f7b899871cb53ae501b2457f6e@o4512661330067456.ingest.us.sentry.io/4512661342978048",
//   integrations: [Sentry.mongooseIntegration()],
// });

import 'dotenv/config';
import * as Sentry from "@sentry/node";

Sentry.init({
    dsn: process.env.SENTRY_DSN,

});