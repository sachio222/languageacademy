# Signed review records

Each file here is one reviewer's record of one review, in the shape `../record-schema.json` gives: who reviewed (by role and qualification), the date, the commit, the sha256 of each file reviewed at that commit, each finding with its resolution, a verdict and the reviewer's statement. Save a record as `<lang>/<YYYY-MM-DD>-<label>.json`, or `shared/<YYYY-MM-DD>-<label>.json` for a review of the tools.

A record stays here once committed. When a file it reviewed changes, the record becomes stale: it remains as history but can no longer be cited, and a pack file it covered drops back from reviewed to checked. `node review/check-records.mjs` reports each record as current or stale, and fails when a record names a commit or a file hash the repository does not hold, or when a pack file is marked reviewed without a current record from someone other than the team's own model.

No record has been filed yet.
