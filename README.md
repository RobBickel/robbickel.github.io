# Rob Bickel Agency

Source for [robbickel.com](https://robbickel.com).

Rob Bickel Agency provides managed software services: the ongoing ownership a managed IT provider gives your network, applied to the applications, integrations, and internal tools your business depends on. Companies invest heavily to build software, then leave it without an owner. We keep it healthy, so it stops being a risk and goes back to being an asset.

## Rob Bickel

Rob is a technologist and engineering leader with more than 20 years of experience building scalable systems in fintech, SaaS, and high-growth startups. He has led global engineering teams, modernized enterprise platforms, and launched data-driven products, across large enterprises and zero-to-one startups alike, with deep experience in IoT, digital marketing technology, and artificial intelligence.

Rob leads every client relationship personally. Onshore and nearshore engineers handle implementation, monitoring, patching, and day-to-day coverage in U.S.-aligned time zones. He grew up off-grid in the interior of Alaska and is based in Wildwood, Missouri. The agency works with companies across the United States.

[About](https://robbickel.com/about/) · [LinkedIn](https://linkedin.com/in/robbickel) · [Book a 20-minute call](https://robbickel.com/contact/#book)

## Services

- **[Software Portfolio Audit](https://robbickel.com/portfolio-audit/).** A fixed-scope baseline of your software estate: capability map, application portfolio, heat map, target state, and a sequenced roadmap.
- **After-build ownership.** Monitoring, patching, tested recovery, documentation, and access held in your company's name.
- **Change management.** Every change assessed, tested, released, and recorded.
- **Break-fix.** Stabilize a failed system, find the real cause, make the smallest safe fix, and document it.
- **Also available:** [data platform ownership](https://robbickel.com/data-platforms/), [healthcare data and integration](https://robbickel.com/healthcare/), [hardware and embedded engineering](https://robbickel.com/embedded-engineering/), and [technical advisory](https://robbickel.com/services/consulting/).

See [all services](https://robbickel.com/services/).

## Software we've built and operated

| Product | What it is |
|---|---|
| [M2M Gateway](https://m2mgateway.net) | Connectivity, device, and application management for connected devices. |
| [Kyooret](https://kyooret.com) | Catalog a collection, get help with an estate, and run your own auctions. |
| [TraffikCo](https://traffikco.com) | Marketing workspace for launching new products and services: test demand, publish, and grow. |
| GovScan | Legislative and regulatory monitoring with advocacy campaigning. |
| [Facility Access Control](https://facilityaccesscontrol.com) | Phone-based door access tied to a verified identity. |
| [Mo Drones](https://modrones.com) | Hobby shop for giant-scale balsa RC airplanes. |
| [Fractional Pipe](https://fractionalpipe.com) | Phone service on the T-Mobile network with ads and trackers blocked. |
| [FAAS](https://robbickel.com/faas/) | Actuarial modelling and mortality resilience for life insurance and annuities. In development. |
| [Hoststand](https://robbickel.com/hoststand/) | Host stand, guest texting, and reviews. In design. |

## Courses

Self-paced courses licensed to organizations and delivered through Workday Learning or any SCORM LMS: [AI for Enterprise Leaders](https://robbickel.com/courses/ai-for-enterprise-leaders/) and [Databricks for Staff Engineers](https://robbickel.com/courses/databricks-for-staff-engineers/).

## Writing

The [blog](https://robbickel.com/blog/) covers software ownership, portfolio audits, and capability mapping. Free guides, including the Orphaned Software Playbook and the Software Estate Risk Scorecard, are on the [resources page](https://robbickel.com/resources/).

## About this repository

A Jekyll site published by GitHub Pages from the `gh-pages` branch, with Cloudflare in front handling SSL and caching.

- **Pages.** Prose pages are Markdown (`pages/*.md`). Designed product pages such as `faas`, `hoststand`, and `courses` are HTML. Repeated markup lives in `_includes`, for example `service-card.html` and `book-call.html`.
- **Posts.** `_posts/`, published at `/blog/<title>/`. Healthcare technology pages are the `_healthcare_tech` collection.
- **Redirects.** Use `redirect_from` or `redirect_to` in front matter only. `_layouts/redirect.html` keeps the query string and hash, so UTMs survive the hop.
- **Styles.** `assets/css/site.scss`.
- **Building locally.** GitHub Pages builds with the `github-pages` gem (Jekyll 3.10), which needs Ruby below 4.0. Build in a `ruby:3.3` container with `gem "github-pages", "232"`, then compare the output with the previous build before pushing.

Pushing to `gh-pages` publishes the site.

## Credits

Originally based on [Portfolio Jekyll Theme](https://github.com/LeNPaul/portfolio-jekyll-theme) by Paul Le, used under the MIT license (see [LICENSE.md](LICENSE.md)). The site has since been redesigned throughout.
