---
title: "The Real Cost of a Data Platform: The Vendor Bill and the Team That Runs It"
date: 2026-11-13 09:00:00 -0600
description: "What a data platform really costs: the Fabric, Snowflake, or Databricks bill, plus the fully loaded cost of the team that runs it, worked through with two examples."
image: /assets/img/blog/data-platform-costs-level-1-vs-level-2.png
---

Most data platform budgets are built from the vendor's pricing page. That number is real, and it is usually the smaller one.

This piece separates two numbers. The **vendor bill** is what you pay the vendor: capacity, credits, compute units, storage, and the licenses people need to read the reports. The **full cost** is the vendor bill plus the internal team that keeps the platform running: the people who fix pipelines, absorb source-system changes, manage access, upgrade the orchestrator, and answer "why doesn't this number match?"

Both are worth knowing. The vendor bill is what procurement negotiates. The full cost is what the business actually pays, and it is the number that tells you whether the platform fits your data size.

For how the platforms differ on who runs them and what it would take to leave, see [Snowflake vs Databricks vs Microsoft Fabric, and Where Airflow Fits](/blog/snowflake-vs-databricks-vs-microsoft-fabric-vs-airflow/). This piece puts numbers on the cost.

## The vendor bill

Each platform bills on a different model, and the model decides what you have to watch. All prices below are published US list prices as of November 2026, pay-as-you-go unless stated. Your region, edition, and any committed-use discount will change them, so check the vendor's own pricing page before you budget.

| Platform | What you pay for | What to watch |
|---|---|---|
| Microsoft Fabric | Capacity shared by every workload, at $0.18 per capacity unit hour. An always-on F2 is about $263 a month ($156 reserved for a year); an F64 is about $8,410 ($5,003 reserved). OneLake storage is extra. | Below F64, everyone who views a report needs a Power BI Pro license at $14 per user per month. |
| Snowflake | Credits, consumed while a warehouse runs: one an hour for X-Small, doubling with each size. $2, $3, or $4 a credit on Standard, Enterprise, or Business Critical (AWS US East). Storage about $23 per terabyte per month. | Per-second billing with a 60-second minimum every time a warehouse resumes. |
| Databricks | Databricks Units (DBUs), priced by compute type. On AWS Premium, classic jobs compute is $0.15 per DBU and a serverless SQL warehouse $0.70. | Classic compute also bills the cloud provider's virtual machines, on a separate invoice. Serverless rates include them. |
| Airflow (Amazon MWAA) | A small managed environment at about $0.49 an hour, roughly $358 a month. | It bills for every hour the environment exists, whether or not anything runs. Fabric can run Airflow jobs inside its capacity instead. |

Power BI licensing is the detail that changes the math on Fabric. At F64 and above, viewers can use free licenses, and only the people who build reports need Pro. How reports connect to the platform also moves this bill more than most teams expect; [Is Your Reporting Querying the Wrong Layer?](/blog/is-your-reporting-querying-the-wrong-layer/) explains why.

## The team that runs it

The team's cost is harder to see because it is spread across payroll, not invoices. It is also where most of the money goes.

Every labor figure in this piece is a fully loaded employer cost: what a role costs you to employ, not the salary on the offer letter. The starting point is the US Bureau of Labor Statistics wage data for May 2025. BLS has no separate category for data engineers or platform engineers, the titles most people running these platforms carry today; database architects and database administrators are the closest match. Database architects earned a median of $139,500, and the top 10 percent earned more than $204,000. Database administrators earned a median of $104,620, and the top 10 percent more than $163,320. Wages are only part of what an employer pays. For management and professional occupations, wages and salaries were 67.4 percent of employer compensation costs in June 2026, with paid leave, insurance, retirement, and payroll taxes making up the rest. Dividing by 0.674 gives the fully loaded cost:

| Role | Fully loaded, median | Fully loaded, top 10 percent |
|---|---|---|
| Database architect | about $207,000 a year | about $303,000 a year |
| Database administrator | about $155,000 a year | about $242,000 a year |

The median is a typical hire. Someone who can own a production Fabric, Snowflake, or Databricks platform without supervision is usually closer to the top of the range. Don't discount these figures for a lower-cost city, either. People with these skills are few, and they can work remotely for employers anywhere, so a St. Louis company competes with the national market. In our experience, St. Louis offers for these roles land within about 5 percent of the top of that market, far closer than regional wage tables for the overall workforce would suggest. Even these figures leave out recruiting fees, the months before a new hire is productive, and cover for vacations and departures.

Here is the work that team does, regardless of platform:

- **Pipelines.** Failed loads, reruns, and the changes needed when a source system adds, renames, or removes a field.
- **Orchestration.** Keeping the scheduler and every job definition current. Airflow 2 reached end of life in April 2026, so any Airflow 2 deployment still running is an upgrade someone has to own.
- **Access and governance.** Who can see what, reviewed on a schedule, with a record an auditor can read.
- **Cost control.** Watching consumption on Snowflake and Databricks, and capacity usage on Fabric, before the month closes.
- **Definitions.** Keeping one agreed meaning of revenue, margin, and active customer, so two reports don't give two answers.
- **Questions.** The steady stream of "why doesn't this match?" from the business.

## Two worked examples

The following examples use the list prices and fully loaded labor costs above. The staffing levels are illustrative assumptions, not benchmarks. Replace them with your own.

**A smaller estate.** A company reports on a few hundred gigabytes from five or six source systems, refreshed a few times a day, read by about 40 people. It runs Fabric on a reserved F2.

- Vendor bill: F2 reserved at about $156 a month, plus 40 Power BI Pro licenses at $14, comes to roughly $8,600 a year.
- Team: assume half of one database administrator's time keeps it running, about $78,000 to $121,000 a year fully loaded.
- Full cost: roughly $86,000 to $130,000 a year.

Here the vendor bill is a tenth of the real cost or less. Moving to a cheaper platform would barely change the total.

**A mid-sized estate.** A company runs a lakehouse with a dozen sources, near-real-time feeds for operations, and reports read by several hundred people. It runs Fabric on a reserved F64.

- Vendor bill: F64 reserved at about $5,003 a month comes to about $60,000 a year. Viewers no longer need Pro licenses.
- Team: assume one database architect and one database administrator, about $362,000 to $545,000 a year fully loaded.
- Full cost: roughly $422,000 to $605,000 a year.

The vendor bill is now a larger share, 10 to 14 percent, but the team still dominates.

The examples point to the same conclusion. For a mid-sized company, the platform decision is mostly a staffing decision.

If you'd like both numbers worked out for your own platform, [book a 20-minute call](/contact/#book).

## Is it worth it at your data size?

In TOGAF terms, a data platform realizes [information capabilities](/blog/own-the-capability-not-the-application/): management reporting, demand planning, customer analytics, regulatory reporting. The right size of platform follows from what those capabilities require, not from what the platform can do. Five questions get you most of the way:

1. **How much data, and how fast is it growing?** If everything you report on fits comfortably in a single relational database, a full lakehouse adds work for the team that runs it without adding much capability.
2. **How fresh does it need to be?** Daily or hourly reporting can be served by scheduled refreshes. Near-real-time operational feeds justify streaming and the people who can run it.
3. **How many sources, and how often do they change?** Every source is a pipeline someone owns. The number of sources predicts the team's cost better than data volume does.
4. **How many people read the reports?** On Fabric, the viewer count decides when capacity beats per-user licensing. At list price, a reserved F64 costs about the same as Pro licenses for roughly 360 viewers, and about 600 at pay-as-you-go.
5. **Who will own it after launch?** If the answer is "the person who built it," the team cost is already being paid, just without a plan for when that person moves on.

A platform is worth it when the capabilities it supports need what it does, and when the cost of running it has a named owner and a budget. It is oversized when its main effect is to add pipelines, licenses, and a scheduler that one person keeps alive.

## Making the running cost smaller

The vendor bill can be negotiated. The cost of the team is reduced by how the platform is run:

- **Keep transformations and orchestration in code,** in a repository, with tests. Code can be reviewed, handed over, and fixed by someone other than its author.
- **Fewer, better pipelines.** [Retire feeds nobody reads](/blog/lifecycle-decisions-on-a-capability-map/). Every pipeline you remove is running cost you stop paying.
- **Monitor before the business notices.** A failed load caught at 6 a.m. is a rerun. Caught at the 9 a.m. meeting, it is a morning of reconciliation.
- **Treat upgrades as scheduled work,** not emergencies. The Airflow 2 end of life was announced well in advance, and so are most platform changes.
- **Record decisions,** with the conditions that would make you revisit them, using TOGAF's Architecture Change Management (Phase H) as the review cadence.

## Hiring the team, or having the platform owned

The worked examples assume you hire. For many companies that is the hardest way to pay for running a platform, for reasons the salary tables don't show.

- **The work doesn't come in whole people.** The smaller estate needs about half a person. You can't hire half a database administrator, so you either hire a whole one or add the platform to someone's existing job, which is how most platforms end up owned by "the person who built it."
- **One person is a single point of failure.** Vacations, sick days, and resignations all land on the platform. Covering those weeks properly is what a second hire would be for.
- **The skills are wider than one role.** The six areas above rarely sit in one person. Someone strong on access and performance tuning may not be the person to upgrade an orchestrator or settle a dispute over what "active customer" means.
- **Knowledge leaves with the hire.** Unless code, runbooks, and decisions live in your repositories and documentation, a departure restarts recruiting and the learning curve at the same time.

A managed owner changes the shape of the cost. The six areas are covered by a team that already has the skills, the work is sized to your estate rather than to a whole headcount, cover doesn't depend on one person's calendar, and what the team knows is written down in repositories and runbooks your company owns.

## Where we come in

Running the platform is the work we take on, as [data platform ownership](/data-platforms/). We provide after-build ownership of your pipelines, orchestration, and the applications around your data platform, with monitoring, upgrades, access reviews, cost control, and documentation. We run change management so every change to a pipeline or a definition is assessed, tested, and recorded. And when the numbers are wrong on the morning they matter, we step in urgently and leave the platform supportable.

If you'd rather start with a fixed-scope baseline, the [software portfolio audit](/portfolio-audit/) maps every system you run, the data platform included, with what each one costs to own and what to keep, consolidate, or retire.

If you want to know what your platform really costs to run, and whether it fits your data size, [tell us about it](/contact/).
