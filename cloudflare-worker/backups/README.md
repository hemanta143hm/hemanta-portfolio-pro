# D1 backups

The SQL export is intentionally git-ignored by default because it can contain contact messages and personal data.

The optional GitHub Actions workflow explicitly adds `d1-latest.sql` to a **private** repository. Keep the repository private and restrict access. For a separate backup, copy exports to an independent secure location and test restoration.
