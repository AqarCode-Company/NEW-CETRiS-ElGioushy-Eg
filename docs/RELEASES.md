# Releases

The site and the API share one [semantic version](https://semver.org/).

## Where the version lives

| File | Field |
| --- | --- |
| `el-geoushy/package.json` | `version` |
| `backend/Directory.Build.props` | `Version`, `AssemblyVersion`, `FileVersion`, `InformationalVersion` |
| `CHANGELOG.md` | A section for each version |

## Choosing the number

| Change | Before 1.0.0 | From 1.0.0 |
| --- | --- | --- |
| Breaking change | Minor | Major |
| New feature | Minor | Minor |
| Fix, dependency patch, or docs | Patch | Patch |

## Publishing

1. Set the same version in both version files.
2. In `CHANGELOG.md`, move the `Unreleased` items into a new `## [X.Y.Z] - YYYY-MM-DD - Release name` section (the name is optional) and update the links at the bottom.
3. Merge the change to `main` with CI passing.
4. Tag it:

   ```sh
   git checkout main
   git pull
   git tag -a vX.Y.Z -m "Release vX.Y.Z"
   git push origin vX.Y.Z
   ```

The tag starts the Release workflow. It builds both applications and creates a GitHub release titled `vX.Y.Z - Release name` from the changelog section, with `frontend-X.Y.Z.zip` and `backend-X.Y.Z.zip` attached. It stops if the tag does not match `el-geoushy/package.json` or the changelog has no section for that version.

To run the packaged site, unzip `frontend-X.Y.Z.zip` and run `pnpm install --prod --frozen-lockfile`, then `pnpm start`.

To test the build without publishing, run the workflow by hand from the Actions tab on a branch.
