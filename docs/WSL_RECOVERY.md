# V1.4 recovery

The active working copy is restored-v1.3. It has a normal .git directory and an existing SSH origin. Use git status -sb and git remote -v before doing any recovery. For an isolated copy, run git clone -b main Bharosa-Setu-v1.4.bundle recovered-v1.4 from the release directory. The source ZIP excludes Git metadata and dependencies. The standalone at dist/Bharosa-Setu.html opens without installation. Keep these backups private.

The instructions below describe the original V1.3 recovery only.

# WSL recovery · V1.3

The intended private repository is shubhamFoT/Bharosa-Setu. No writable original Git metadata or verified remote was available here. The five previous commits are ancestors of this local release. The original bundle and recovery/previous.html retain the earlier application.

## Existing folder

~~~bash
P='/mnt/c/Users/SHUBHAM/Desktop/Study Material/Hackathon Projects/Bharosa-Setu'
cd "$P"
git --git-dir=.history.git --work-tree=. log --oneline
git --git-dir=.history.git --work-tree=. bundle verify "$P/Bharosa-Setu-v1.3.bundle"
npm install
npm run dev -- --host 127.0.0.1
~~~

Open http://127.0.0.1:5173/#/ or open dist/Bharosa-Setu.html from Explorer. The latter needs no installation.

## Restore a normal Git working copy without disturbing the original

Keep the updated bundle in the target folder. These commands create an isolated clone inside it. If the clone directory exists Git will refuse to replace its contents.

~~~bash
set -e
P='/mnt/c/Users/SHUBHAM/Desktop/Study Material/Hackathon Projects/Bharosa-Setu'
git clone -b main "$P/Bharosa-Setu-v1.3.bundle" "$P/restored-v1.3"
cd "$P/restored-v1.3"
git bundle verify "$P/Bharosa-Setu-v1.3.bundle"
git merge-base --is-ancestor fd96d9c HEAD
git remote rename origin recovery
git log --oneline
npm install
npx playwright install --with-deps firefox
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
~~~

If recovering after complete loss of the target folder, keep the bundle one directory above the target and use the following instead of the clone step. Never remove a .git directory.

~~~bash
P='/mnt/c/Users/SHUBHAM/Desktop/Study Material/Hackathon Projects/Bharosa-Setu'
test ! -e "$P" && git clone -b main "$(dirname "$P")/Bharosa-Setu-v1.3.bundle" "$P"
~~~

The source ZIP is an alternative without Git history. Extract to an empty directory and use npm install. Use Node 24 and npm 11. The offline lockfile lacks some optional platform packages and can fail npm ci.

## Optional private remote verification

Only from the isolated clone with an authenticated GitHub CLI and after confirming permission. The following checks do not push.

~~~bash
set -e
test "$(gh repo view shubhamFoT/Bharosa-Setu --json nameWithOwner,visibility --jq '.nameWithOwner+" "+.visibility')" = 'shubhamFoT/Bharosa-Setu PRIVATE'
git remote add origin https://github.com/shubhamFoT/Bharosa-Setu.git
git fetch origin
git branch -r
~~~

If origin/main exists, check git merge-base --is-ancestor origin/main HEAD before any fast-forward push. For divergent or unrelated history, reconcile in a reviewed branch. Never force push or change visibility. Do not trigger Pages publication.
