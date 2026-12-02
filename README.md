# SupoSystem Encyclopedia — publication repository
Official institutional reference work under the direction of Michael S. Moniz. Not independent scholarship or external recognition.

This repository is PUBLIC. Never commit drafts awaiting disclosure clearance, private source text, sealed material, secrets or personal information. Use separate private editorial staging. Only independently accepted entries may be copied into `docs/entries/`. All project descriptions distinguish documentation from validation.

## Build
Python 3.11 or later: `python -m pip install -r requirements.txt`; `python scripts/validate.py`; `mkdocs build --strict`. `mkdocs serve` previews locally.

## Release
Create the repository with the default branch `main`. Protect `main`, require independent review and the validation check if supported by the plan. Select GitHub Actions in Settings → Pages. The workflow deploys only on a manual dispatch from main. Configure the verified custom domain and DNS as described in the founding handoff. Do not deploy until the editor authorizes release. Initial scaffold contains zero entries.

Content license to be confirmed by the founding editor; source-specific licenses remain applicable. Do not infer that public availability grants blanket republication rights.
