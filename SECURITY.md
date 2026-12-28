# Security policy

## Reporting a vulnerability

Do not describe a vulnerability in a public issue. If the repository's [Security tab](https://github.com/AqarCode-Company/NEW-CETRiS-ElGioushy-Eg/security) offers **Report a vulnerability**, use it. If it does not, open an issue that only asks for a private contact, with no details.

In the private report, include:

- what the problem is and its impact,
- steps or a proof of concept to reproduce it,
- the affected area (`el-geoushy/` or `backend/`),
- a suggested fix, if you have one.

## Supported versions

Only the latest code on `main` receives fixes.

## Known limits of the MVP

These are by design and do not need a report:

- `/admin` has no login. It changes only the visitor's own browser storage.
- The backend has no authentication. Product creation is available only in Development.

## Secrets

- Never commit secrets. Use environment variables, .NET user secrets, or the hosting platform's secret store.
- Next.js variables prefixed `NEXT_PUBLIC_` are embedded in the browser bundle. Treat them as public.
- If a credential may have been exposed, rotate it first, then review the branch history.
