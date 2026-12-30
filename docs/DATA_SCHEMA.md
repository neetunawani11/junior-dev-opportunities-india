# Opportunity data schema

The website reads `data/opportunities.json` directly. Each item must be a JSON object with these fields:

| Field | Type | Notes |
| --- | --- | --- |
| id | string | Stable unique slug |
| company | string | Employer name |
| title | string | Exact role title |
| location | object or string | City/state/country when known |
| work_mode | string | `remote`, `hybrid`, or `onsite` |
| employment_type | string | `internship`, `full_time`, or `contract` |
| experience_months | object | Numeric `min` and `max` months; use null for unspecified |
| graduation_year_requirement | string or null | Never infer eligibility |
| skills | array of strings | Skills stated in the listing |
| source_url | string | Direct official employer listing |
| last_checked | string | ISO date, YYYY-MM-DD |
| fee_policy | string | Record what the listing says; don't infer |

## Freshness

The site labels a listing “Recheck needed” when its `last_checked` date is more than 30 days old. This is a reminder to verify the official page, not proof that the role has closed. Do not change a check date unless someone has actually reviewed the official listing.

## Adding entries

1. Confirm the page is an official employer application page.
2. Confirm India eligibility and junior-level fit.
3. Record exact requirements and unknowns honestly.
4. Check for duplicate IDs and URLs.
5. Run `python check_data.py` before opening a pull request.
