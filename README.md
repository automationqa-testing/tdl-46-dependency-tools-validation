# tdl46-dependency-validation

Test fixture for **TDL-46**. The dependency tools `libyear`, `npm-audit`, `npm-ls` and `pip-audit`
must report **Failed** (with a general reason) when they produce no usable report, and must never
show "Completed, 0 findings" for a tool that did not run. All code here is dummy data.

Scan each branch with a NEW run and compare the dependency tool tasks.

| Branch | Content | Expected |
|---|---|---|
| `main` | Healthy JavaScript, valid lock file, all packages current | Test 3 and 5: tools complete, clean repo shows a measured 0, `npm outdated` Completed (not Failed) |
| `t1-js-corrupt-lockfile` | `package-lock.json` truncated, not valid JSON | Test 1 and 2: affected tasks Failed with a general reason, not Completed with 0. Error text has no file names, tool names, exit codes or raw output |
| `t1b-js-no-lockfile` | `package.json` with dependencies, no lock file | Exploratory: record what each tool shows (Failed or N/A) |
| `t3-js-vulnerable` | JavaScript with old, known-vulnerable packages (lodash 4.17.4, minimist 0.0.8) | Test 3: real findings still reported, not 0 |
| `t3-py-healthy` | Python, `requirements.txt` with the latest `requests` | Test 3: `pip-audit` completes, measured result |
| `t3-py-vulnerable` | Python, old known-vulnerable pins (django 2.2.0, requests 2.19.0, pyyaml 5.3) | Test 3: `pip-audit` reports vulnerabilities, not 0 |
| `t4-py-no-deps` | Python only, no requirements, lock or pyproject file | Test 4: `pip-audit` is N/A, not Failed |
