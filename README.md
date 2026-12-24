# Tnega

Live: [https://www.tnega.app](https://www.tnega.app)

Tnega is the structural engineering review agent I am building. It is designed
to check reinforced concrete drawings against ACI 318-19 and ASCE 7-16, mark
where a general AI model is likely to go wrong, and send every life-safety
finding to an engineer. This repository holds the site.

**Companion repository: [expert-eval-harness](https://github.com/sabaazdn73/expert-eval-harness).**
Before the review agent is trusted with real drawings, it has to be measured.
expert-eval-harness holds expert-written structural engineering tasks, runs them
on current AI models, grades the answers and keeps only the tasks the models find
hard. How the tasks are designed is set out in
[Where the Human Belongs](https://github.com/sabaazdn73/expert-eval-harness/blob/main/docs/where-the-human-belongs.md).

## What is on the site

| Page | What it shows | Code |
|---|---|---|
| [Home](https://www.tnega.app/) | The review agent and what it is designed to check | `frontend/src/engineering/` |
| [Code Town](https://www.tnega.app/town/) | An interactive 3D town of US reinforced concrete structures, railway bridge KW51 and a concrete girder road bridge: for each member, the governing provisions, the checks that matter and where a general AI model is likely to go wrong. KW51 is built from KU Leuven's finite element model (`kw51.js`, CC BY-NC-SA 4.0); the road bridge from Fig. 1 of Vereecken et al., IALCCE 2025 (doi:10.1201/9781003595120-79) | `frontend/public/town/` |
| [Review Gauntlet](https://www.tnega.app/gauntlet/) | 42 attempts by four AI models on six expert structural review tasks, each stamped approved, rejected or no answer, with the code book closed or open | `frontend/public/gauntlet/` |
| [Eval Task Pipeline](https://www.tnega.app/eval/) | How each expert evaluation task moves through nine stages, where the human signs, what the grader is given, and how the models score | `frontend/public/eval/` |
| [Review Notebook for Civil Engineers](https://www.tnega.app/notebook/) | Structural engineering fundamentals, module by module, with worked examples, figures, practice problems, traps to test on AI models and the checks a review agent should run | `frontend/public/notebook/` |
| [Vasco da Gama modal study](https://www.tnega.app/bridge/vasco-da-gama/) | An OpenSeesPy model of the cable-stayed Vasco da Gama Bridge in Lisbon, calibrated to frequencies measured in a published ambient vibration test, with a held-back check on higher modes | [`research/vasco-da-gama-modal/`](research/vasco-da-gama-modal/README.md) |
| [BIM Practice](https://www.tnega.app/bim/) | Free structural BIM practice: model the TB-01 building in FreeCAD or Bonsai, follow the steps, and check your IFC file in the browser | `frontend/public/bim/` |
| [Open road safety data](https://www.tnega.app/road-data/) | Open records of bridges, road works, crashes and traffic counts for Belgium, the Netherlands and Germany from 58 public sources, joined per bridge, road and region, with a link to the map and the files | `frontend/public/road-data/`, data in [open-road-safety-data-be-nl-de](https://github.com/sabaazdn73/open-road-safety-data-be-nl-de) |

Also on the site: [Hava Air Canvas](https://www.tnega.app/hava/), a browser app
for explaining an idea by drawing it in the air, and my photography.

## How it is built

The site is a Vite and React app in [`frontend/`](frontend/README.md), deployed
on Vercel. The home page is a React page; the town, the gauntlet, the pipeline
page, the notebook, the bridge study and the BIM practice are static pages
under `frontend/public/`. The bridge study page is written by
`research/vasco-da-gama-modal/build_page.py` from the model's results.

## Running the site locally

From `frontend/`:

```bash
npm install
cp .env.example .env
npm run dev
```

`npm run build` runs the project's selfchecks before `vite build`.

The bridge model, from `research/vasco-da-gama-modal/`:

```bash
pip install -r requirements.txt
python model.py
python calibrate.py
python figures.py
```

## Tnega Finance

The same domain also hosts Tnega Finance, at
[tnega.app/finance](https://www.tnega.app/finance), a separate product kept in
this repository: what a tokenized stock or ETF really costs to buy on each
chain, issuer controls, baskets of tokenized stocks, a wallet's holdings, and
an MCP server that prepares an order for the user to sign in their own wallet.
Its API and MCP server are in [`backend/`](backend/README.md), the swap probe
behind the cost figures in [`contracts/`](contracts/README.md), the receipt
program in [`solana/tnega-receipt/`](solana/tnega-receipt/), the MCP install
package in [`mcp/npm/`](mcp/npm/README.md), and its documentation in
[`docs/`](docs/README.md), also on the site at
[/finance/docs](https://www.tnega.app/finance/docs).

### Running Tnega Finance locally

From `backend/`:

```bash
python -m venv venv && ./venv/bin/pip install -r requirements.txt
cp .env.example .env
./venv/bin/uvicorn server:app --reload --port 8000
./venv/bin/python scripts/api_selfcheck.py
```

Then the site from `frontend/` as above; it reads the API at
`VITE_API_BASE_URL` (default `http://localhost:8000`).

## Licence and notices

MIT, see [LICENSE](LICENSE), except the photographs in
[`frontend/public/photography/photos/`](frontend/public/photography/photos/): those are
© Saba Azadegan, all rights reserved, and the MIT licence does not cover them.
The geometry of railway bridge KW51 in [`frontend/public/town/kw51.js`](frontend/public/town/kw51.js), from the finite element
model by K. Maes, M. van de Velde and G. Lombaert (KU Leuven), is under CC BY-NC-SA 4.0, like its source.
Third-party dependencies and their terms are in
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). Data sources and their terms
are described in [docs/data-sources.md](docs/data-sources.md).
