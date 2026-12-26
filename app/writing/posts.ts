export const posts = [
  {
    id: "n-plus-one-sync-pipeline",
    title: "Batching MongoDB queries in a hotel inventory sync",
    summary:
      "Our test hotel had too few rooms to expose the cost of a query inside a loop.",
    body: [
      "The sync job sends room availability to booking sites. I tested it with a small hotel and the job finished quickly. When I profiled a full run with a larger inventory, I saw the query count grow with every record.",
      "I had put a MongoDB lookup inside the loop. I moved the reads ahead of it, fetched the related documents in batches and indexed them by ID in memory. The loop could then look up each document in a map.",
      "The outbound requests had a similar problem. We sent a separate update for each date. I switched to the booking platforms’ bulk endpoints so we could send a range of dates together.",
      "I now count database queries over a complete sync cycle with a realistic inventory. I check outbound requests per booking channel separately, since batching the reads has no effect on those calls.",
    ],
  },
  {
    id: "backend-that-only-worked-with-my-frontend",
    title: "Sharing business logic between REST and GraphQL",
    summary:
      "Adding a mobile app exposed how much of our API depended on the web client.",
    body: [
      "I worked on both the web app and its backend. I shaped API responses around my React components and left some business rules in the browser. When the mobile team started using the API, they had to reproduce those rules in their app.",
      "We also maintained separate implementations of the same features in REST controllers and GraphQL resolvers. Fixing a rule in the resolver could leave the REST endpoint returning a different result.",
      "We moved the rules into shared services. The controller reads the HTTP request and the resolver reads GraphQL arguments. Both pass their inputs to the same service function and format the result for their clients.",
      "That gave us a place to change a rule without coordinating a web deployment with a mobile app release.",
    ],
  },
  {
    id: "cron-job-that-did-nothing",
    title: "A sync job that finished without processing any records",
    body: [
      "We found stale data several days after a scheduled sync stopped doing useful work. The process kept exiting successfully. An upstream step had returned an empty list, so the loop never ran and there was no exception to log.",
      "I added a summary to each run with the duration and counts of records scanned, written and failed. For this sync, an empty input was unusual enough to warrant an alert.",
      "That alert would be noisy for a job that only picks up new changes. In that case, an empty run can simply mean nothing changed.",
    ],
  },
  {
    id: "schema-change-without-migration",
    title: "Changing a MongoDB document while old records still exist",
    body: [
      "I changed the shape of a document without migrating the records already in MongoDB. For nearly a day the API returned different results depending on whether it read an old or a new record.",
      "I now start by deploying code that can read both shapes. I add the new field with a safe default, backfill older documents in batches and check how many still need updating.",
      "I keep the old field until every reader has switched over. The previous application version may still depend on it during the transition.",
    ],
  },
];
