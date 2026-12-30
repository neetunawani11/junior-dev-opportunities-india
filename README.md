# Junior Developer Opportunities India

A free, community-maintained directory of junior developer jobs and internships in India. Browse roles, filter by skills and work mode, and apply through official employer pages.

## Live website

After enabling GitHub Pages, the site is published from the repository root. See [DEPLOYMENT.md](DEPLOYMENT.md) for the one-time setup.

## What this project includes

- A responsive, searchable website for entry-level developer opportunities.
- Filters for work mode, employment type, experience, and keyword.
- Official employer application links.
- A visible freshness warning for listings not checked in the last 30 days.
- Structured opportunity data in `data/opportunities.json`.
- A Python data validator and automated GitHub Actions checks.
- Contributor guidance and a documented data schema.

## Who should use it

We focus on internships and junior roles relevant to applicants in India, generally requiring 0–2 years of professional experience. Remote roles must explicitly allow applicants in India.

We do not infer graduation-batch eligibility or career-gap acceptance. If a listing does not state a requirement, record **Not specified**.

## Current opportunities

The website reads from [data/opportunities.json](data/opportunities.json). Each role links to its official employer listing. A last-checked date is a record of review, not a guarantee that a vacancy is still open.

**Important:** Listings older than 30 days are labelled **Recheck needed**. Always confirm current availability, eligibility, location, and application status on the employer's page.

## Run locally

No framework, package installation, API key, or database is required.

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Validate data

Python 3.11 or newer is recommended.

```bash
python check_data.py
python -m pytest
```

GitHub Actions runs the data validator on pushes and pull requests to `main`.

## Project structure

```text
.
├── .github/workflows/validate-data.yml
├── assets/
│   ├── app.js
│   └── styles.css
├── data/opportunities.json
├── docs/DATA_SCHEMA.md
├── tests/test_data.py
├── check_data.py
├── index.html
├── DEPLOYMENT.md
├── CONTRIBUTING.md
└── LICENSE
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before adding or changing a role. Only add genuine opportunities with a direct official application URL. Do not add referral promotions, invented listings, or roles requiring applicants to pay an application fee.

Run the validator before opening a pull request.

## Roadmap

- [x] Structured opportunity data.
- [x] Searchable responsive website and filters.
- [x] Data validation and automated checks.
- [x] Freshness warnings for older listings.
- [ ] Add more personally verified, currently open opportunities.
- [ ] Automate a review queue for stale listings without automatically claiming that jobs are open.

## License and independence

Original project code and documentation are available under the [MIT License](LICENSE). Linked job listings and company materials remain subject to their owners' rights and terms. This project is independent and is not affiliated with the listed employers.
