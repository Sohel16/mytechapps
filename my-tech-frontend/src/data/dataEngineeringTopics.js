export const dataEngineeringTopics = [
  {
    id: 'introduction',
    title: 'What is data engineering?',
    content: 'Data engineering makes data available, reliable, and usable for analysis and applications. A typical pipeline collects data from source systems, stores it, transforms it into useful models, checks its quality, and publishes it for consumers.',
    docsUrl: 'https://cloud.google.com/learn/what-is-data-engineering',
    sections: [{ title: 'Your learning path', steps: ['Start with SQL and Python, then learn files, data modeling, pipelines, and warehouses.', 'Practice locally with sample data. PostgreSQL and Python are enough for the first exercises; cloud services are optional.', 'Build the capstone after completing the lessons and document your decisions.'] }],
  },
  {
    id: 'setup-and-sample-data',
    title: 'Set up a practice database',
    content: 'PostgreSQL is a relational database with a useful SQL dialect for learning. Install PostgreSQL and its psql client, create a separate empty practice database, and connect to it. Do not run these exercises against production data.',
    docsUrl: 'https://www.postgresql.org/docs/current/tutorial-start.html',
    sections: [{
      title: 'Create sample data',
      steps: ['In psql connected to your practice database, run this script once. The later SQL examples use these tables.', 'Dates and amounts are sample values. Keep a copy of the script so you can recreate the data in a new practice database.'],
      code: `CREATE TABLE customers (
  customer_id integer PRIMARY KEY,
  name text NOT NULL,
  region text NOT NULL
);
CREATE TABLE orders (
  order_id integer PRIMARY KEY,
  customer_id integer NOT NULL REFERENCES customers(customer_id),
  ordered_at timestamptz NOT NULL,
  amount numeric(10, 2) NOT NULL CHECK (amount >= 0),
  status text NOT NULL
);
INSERT INTO customers VALUES
  (1, 'Ava', 'North'), (2, 'Ben', 'South'), (3, 'Cleo', 'North');
INSERT INTO orders VALUES
  (101, 1, '2025-01-01 10:00:00+00', 25.00, 'completed'),
  (102, 2, '2025-01-01 11:00:00+00', 40.00, 'completed'),
  (103, 1, '2025-01-02 09:00:00+00', 15.00, 'cancelled'),
  (104, 3, '2025-01-02 12:00:00+00', 30.00, 'completed');`,
    }],
  },
  {
    id: 'sql-basics',
    title: 'SQL: select and filter',
    content: 'SQL describes the data you want. SELECT chooses columns, WHERE filters rows, and ORDER BY controls result order. String values use single quotes. LIMIT is useful for inspecting a small sample.',
    docsUrl: 'https://www.postgresql.org/docs/current/tutorial-select.html',
    sections: [{
      title: 'Query the practice data',
      steps: ['Run this against the sample tables from the setup lesson.', 'Change the minimum amount and inspect the results.'],
      code: `SELECT order_id, amount, status
FROM orders
WHERE status = 'completed' AND amount >= 30
ORDER BY amount DESC
LIMIT 10;`,
    }],
  },
  {
    id: 'sql-aggregations',
    title: 'SQL: aggregations and groups',
    content: 'Aggregate functions summarize rows. GROUP BY produces one result per group, while HAVING filters the groups after aggregation. Decide whether cancelled or missing values should be included before reporting totals.',
    docsUrl: 'https://www.postgresql.org/docs/current/tutorial-agg.html',
    sections: [{
      title: 'Revenue by customer',
      steps: ['Run the query and compare the totals with the raw orders.', 'Change the filter to investigate cancelled orders.'],
      code: `SELECT customer_id, COUNT(*) AS order_count, SUM(amount) AS revenue
FROM orders
WHERE status = 'completed'
GROUP BY customer_id
HAVING SUM(amount) >= 25
ORDER BY revenue DESC;`,
    }],
  },
  {
    id: 'sql-joins',
    title: 'SQL: joins',
    content: 'A join combines related tables using matching keys. INNER JOIN keeps matching rows; LEFT JOIN also keeps unmatched rows from the left table. Joining tables with duplicate keys can multiply rows, so check the relationship before summing.',
    docsUrl: 'https://www.postgresql.org/docs/current/tutorial-join.html',
    sections: [{
      title: 'Combine customers and orders',
      steps: ['Run the query against the practice database.', 'Add a customer without orders and compare LEFT JOIN with INNER JOIN.'],
      code: `SELECT c.name, c.region, o.order_id, o.amount
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.customer_id
ORDER BY c.customer_id, o.order_id;`,
    }],
  },
  {
    id: 'sql-window-functions',
    title: 'SQL: window functions',
    content: 'Window functions calculate across related rows without collapsing them into a single row. PARTITION BY defines groups and ORDER BY defines their sequence. Add a stable tie-breaker when row order matters.',
    docsUrl: 'https://www.postgresql.org/docs/current/tutorial-window.html',
    sections: [{
      title: 'Rank orders per customer',
      steps: ['Run the query and find the newest order for each customer.', 'Try filtering the results in an outer query to keep row_number = 1.'],
      code: `SELECT order_id, customer_id, ordered_at,
  ROW_NUMBER() OVER (
    PARTITION BY customer_id
    ORDER BY ordered_at DESC, order_id DESC
  ) AS order_rank
FROM orders;`,
    }],
  },
  {
    id: 'python-for-data',
    title: 'Python for data work',
    content: 'Python is useful for reading files, calling APIs, validating records, and coordinating pipeline steps. Start with the standard library, then learn tools such as pandas when your data and requirements justify them.',
    docsUrl: 'https://docs.python.org/3/library/csv.html',
    sections: [{
      title: 'Read a CSV file',
      steps: ['Install Python 3 and create orders.csv containing a header: order_id,amount, followed by a few sample rows.', 'Save this code as read_orders.py and run python read_orders.py from the same directory.', 'CSV values start as strings; validate and convert them before calculations.'],
      code: `import csv
from decimal import Decimal

with open('orders.csv', newline='', encoding='utf-8') as file:
    for row in csv.DictReader(file):
        amount = Decimal(row['amount'])
        print(row['order_id'], amount)`,
    }],
  },
  {
    id: 'formats-and-storage',
    title: 'Files, formats, and storage',
    content: 'CSV is simple but has limited type information; JSON handles nested records; Parquet is a columnar format commonly used for analytical workloads. Object storage holds files, while databases provide query and update capabilities. Choose based on data size, access patterns, and tooling.',
    docsUrl: 'https://parquet.apache.org/docs/overview/',
    sections: [{ title: 'Practice', steps: ['Write down a schema for an order: field names, types, required values, and timestamp timezone.', 'Compare a small CSV with equivalent JSON. Notice how missing values and numbers are represented.', 'For larger analytical datasets, explore Parquet compression and column selection using a local tool.'] }],
  },
  {
    id: 'data-modeling',
    title: 'Data modeling and grain',
    content: 'A model defines entities, relationships, and business meaning. Choose a grain—the exact thing one row represents—before picking keys or metrics. Transactional systems often normalize data; analytical models may use fact tables joined to dimensions.',
    docsUrl: 'https://learn.microsoft.com/en-us/power-bi/guidance/star-schema',
    sections: [{ title: 'Design a sales model', steps: ['Define an order fact table with one row per order, an order identifier, a customer key, a timestamp, and an amount.', 'Define a customer dimension with a customer key and descriptive attributes such as region.', 'Write down whether cancelled orders and tax are included in revenue; agree on definitions with consumers.', 'If historical customer attributes matter, decide how to preserve changes instead of silently overwriting history.'] }],
  },
  {
    id: 'etl-and-elt',
    title: 'ETL and ELT',
    content: 'ETL extracts data, transforms it, then loads it. ELT loads raw data first and transforms it in the destination. Both need clear contracts, validation, retries, and lineage; the choice depends on the platform, scale, and governance requirements.',
    docsUrl: 'https://cloud.google.com/learn/what-is-etl',
    sections: [{
      title: 'Transform sample orders',
      steps: ['This PostgreSQL query turns raw orders into a daily completed-revenue result.', 'The explicit UTC conversion makes the day boundary reproducible.'],
      code: `SELECT (ordered_at AT TIME ZONE 'UTC')::date AS order_day,
  COUNT(*) AS completed_orders,
  SUM(amount) AS revenue
FROM orders
WHERE status = 'completed'
GROUP BY 1
ORDER BY 1;`,
    }],
  },
  {
    id: 'ingestion',
    title: 'Ingesting data safely',
    content: 'Sources include databases, APIs, files, and event streams. Capture where each record came from and when it was received. Validate schema and required fields, preserve raw inputs when appropriate, and quarantine malformed records instead of silently dropping them.',
    docsUrl: 'https://cloud.google.com/architecture/data-ingestion',
    sections: [{ title: 'Plan an ingestion job', steps: ['Identify the source owner, schema, update frequency, access method, and expected volume.', 'Fetch a small sample using test credentials, validate its required fields, and record counts.', 'Define what happens when the source is unavailable, the schema changes, or a record is invalid.', 'Document retention, privacy requirements, and a safe way to replay the same input.'] }],
  },
  {
    id: 'incremental-loads',
    title: 'Incremental loads and idempotency',
    content: 'A full load rereads the entire source; an incremental load processes changes since a checkpoint. A reliable checkpoint must account for ties, late arrivals, updates, and deletes. Idempotent writes produce the same result when a batch is retried.',
    docsUrl: 'https://www.postgresql.org/docs/current/sql-insert.html',
    sections: [{
      title: 'Make a retry safe',
      steps: ['In a practice database, create a destination with order_id as its primary key.', 'Upsert by that stable key so replaying the same row updates it rather than duplicating it.', 'In a real job, update the checkpoint only after the destination write commits; plan a lookback or change-data-capture strategy for late changes and deletes.'],
      code: `CREATE TABLE order_snapshot (
  order_id integer PRIMARY KEY,
  amount numeric(10, 2) NOT NULL
);
INSERT INTO order_snapshot (order_id, amount)
SELECT order_id, amount FROM orders
ON CONFLICT (order_id) DO UPDATE SET amount = EXCLUDED.amount;`,
    }],
  },
  {
    id: 'orchestration',
    title: 'Orchestration and scheduling',
    content: 'An orchestrator schedules work and manages dependencies, retries, and visibility. A pipeline can be represented as a directed acyclic graph: ingest, validate, transform, test, then publish. Scheduling alone does not make a job safe to retry.',
    docsUrl: 'https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html',
    sections: [{ title: 'Plan a daily pipeline', steps: ['Draw a dependency graph for ingest → validate → transform → quality checks → publish.', 'Record the data interval each run handles and make each step retryable.', 'Set timeouts, alerts, and a process for reruns and backfills.', 'Start with a local script or scheduler; introduce an orchestrator when coordination needs justify it.'] }],
  },
  {
    id: 'data-warehouses',
    title: 'Warehouses, lakes, and lakehouses',
    content: 'A data warehouse is optimized for analytical queries over modeled data. A data lake stores data in files, often in object storage; a lakehouse adds table and management capabilities on top of lake storage. Product capabilities and pricing differ.',
    docsUrl: 'https://cloud.google.com/learn/what-is-a-data-warehouse',
    sections: [{ title: 'Compare designs', steps: ['Choose a sample workload: daily sales reporting with a small number of analysts.', 'Compare storage, SQL support, access control, operating work, and cost for a managed warehouse and a file-based lake.', 'Separate raw, cleaned, and consumer-ready data logically, and document who owns each layer.'] }],
  },
  {
    id: 'streaming',
    title: 'Streaming and event time',
    content: 'Streaming processes events continuously or in small batches. Event time is when an event happened; processing time is when a system handled it. Events can arrive late, out of order, or more than once, so define windows, lateness policies, and deduplication.',
    docsUrl: 'https://kafka.apache.org/documentation/',
    sections: [{ title: 'Design an event stream', steps: ['Imagine order-created events with an event ID, event timestamp, customer ID, and amount.', 'Decide how long to wait for late events before finalizing a daily report and how to correct a report afterward.', 'Use a stable event ID for deduplication, and plan what happens on replay or failure.', 'Compare this complexity with a daily batch job before choosing streaming.'] }],
  },
  {
    id: 'distributed-processing',
    title: 'Distributed processing with Spark',
    content: 'Distributed engines split work across machines. Spark DataFrames provide a structured API for processing larger datasets, but a single database or Python process is often simpler for small data. Partitioning, data skew, shuffles, and file sizes affect performance.',
    docsUrl: 'https://spark.apache.org/docs/latest/api/python/getting_started/quickstart_df.html',
    sections: [{ title: 'Explore Spark', steps: ['Work through the official PySpark DataFrame quickstart in a local practice environment.', 'Load sample rows, filter completed orders, group by customer, and compare the result with your SQL query.', 'Inspect the execution plan before scaling up, and avoid collecting large results into driver memory.'] }],
  },
  {
    id: 'data-quality',
    title: 'Data quality and testing',
    content: 'Quality checks turn expectations into executable tests. Check freshness, completeness, uniqueness, valid ranges, referential integrity, and business definitions. Test transformations using small known inputs and decide which failures should block publication.',
    docsUrl: 'https://www.postgresql.org/docs/current/ddl-constraints.html',
    sections: [{
      title: 'Check for duplicate orders',
      steps: ['This query should return no rows for the sample table.', 'Add checks for missing customers, negative amounts, and unexpected statuses; report failures rather than hiding them.'],
      code: `SELECT order_id, COUNT(*) AS copies
FROM orders
GROUP BY order_id
HAVING COUNT(*) > 1;`,
    }],
  },
  {
    id: 'security-and-governance',
    title: 'Security and governance',
    content: 'Protect data throughout its lifecycle. Use least-privilege access, encryption in transit and at rest where supported, secret management, appropriate retention, and audit logs. Classify sensitive data and collect only what is needed.',
    docsUrl: 'https://cloud.google.com/architecture/framework/security',
    sections: [{ title: 'Practice', steps: ['Use fictional data for exercises and never commit real credentials or customer records.', 'Document a dataset owner, purpose, schema, access rules, retention period, and downstream consumers.', 'Review who can read raw data versus aggregate reports, and test that access can be revoked.'] }],
  },
  {
    id: 'monitoring-and-cost',
    title: 'Monitoring, recovery, and cost',
    content: 'A successful job is not enough: monitor whether data is complete, correct, and fresh. Track run duration, row counts, failures, and consumption costs. Practice recovery using backups, replayable inputs, and documented backfills.',
    docsUrl: 'https://sre.google/sre-book/monitoring-distributed-systems/',
    sections: [{ title: 'Create an operational checklist', steps: ['Define an expected arrival time and an alert for missing or stale data.', 'Track input, rejected, and output counts for each run, with a run ID and useful error context.', 'Test a restore or replay in a separate environment and document who responds to failures.', 'Review storage and compute consumption and remove unnecessary work without weakening correctness.'] }],
  },
  {
    id: 'capstone',
    title: 'Capstone: sales analytics pipeline',
    content: 'Build a small end-to-end sales pipeline using fictional orders. The goal is a repeatable, tested result that another person can understand and run.',
    docsUrl: 'https://www.postgresql.org/docs/current/tutorial.html',
    sections: [{ title: 'Build and verify', steps: ['Create a practice database and generate a CSV of sample orders, including invalid and duplicate examples.', 'Write a Python ingestion script that validates records, reports rejected rows, and loads valid records into PostgreSQL using parameterized queries.', 'Design a stable key and make rerunning the same input safe; explain how you handle updates and late records.', 'Transform completed orders into a UTC daily revenue table or view, and test totals and data quality with known fixtures.', 'Add run logs, a simple schedule, and setup instructions. Simulate a failed run and verify that a retry produces the correct result.', 'Document data definitions, security, retention, recovery, and possible next steps such as a dashboard or cloud deployment.'] }],
  },
]
