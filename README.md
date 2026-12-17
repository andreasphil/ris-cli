# RIS CLI 🔖

**Unofficial CLI for the [NeuRIS Portal API](https://docs.rechtsinformationen.bund.de/)**

- 🔍 Searches legislation, court decisions, literature, and directives
- 📜 Accepts an ELI as a work, an expression, a manifestation, URL, or the abbreviation of a law
- 🔐 Profiles for local, staging, and testphase, with credentials referenced from 1Password
- 🧰 Output as table when running an interactive session, or JSON when piped
- 🤖 Agent skill included!

> [!NOTE]
>
> This is an unofficial, personal side project. It is not a product of the NeuRIS project. The CLI only reads from the public API.

> [!CAUTION]
>
> The CLI is entirely vibe coded and poorly tested 😬

## Installation

Requires [Node](https://nodejs.org) 26+ and [pnpm](https://pnpm.io) 11+. To store credentials as 1Password references, you also need the [1Password CLI](https://developer.1password.com/docs/cli/).

```sh
git clone git@github.com:andreasphil/ris-cli.git
cd ris-cli
pnpm install
pnpm build
pnpm link --global # puts `ris` on your PATH
```

Instead of `pnpm link`, you can also symlink `bin/ris.mjs` into a directory on your `PATH`. To uninstall, run `pnpm unlink --global`, delete `~/.config/ris-cli`, and delete the cloned repository.

## Usage

```sh
ris --help                    # list all commands
ris <command> --help          # description and flags of one command
ris stats                     # quick check that everything works
```

### Profiles and credentials

A profile contains the API URL and optional credentials. There are three built-in profiles (`local`, `staging`, `testphase`), and you can add your own. Without `--profile <name>`, the CLI uses the default profile, or `http://localhost:8080` if there is none.

The config file lives at `$XDG_CONFIG_HOME/ris-cli/config.json` (usually `~/.config/ris-cli/config.json`). It doesn't contain credentials, only 1Password secret references, which the CLI resolves with `op read` for each request.

```sh
ris config list                    # show profiles and which is the default
ris config use testphase           # set the default
ris config check                   # verify the URL and credentials actually work

# add or change a profile
ris config set staging \
  --url https://ris-portal-staging.dev.tech.digitalservice.dev \
  --user my.name@digitalservice.bund.de \
  --password-ref "op://Employee/ris-staging/password"
```

## Development

Tools: [TypeScript](https://www.typescriptlang.org) ∙ [Node](https://nodejs.org/) ∙ [pnpm](https://pnpm.io/) ∙ [Vitest](https://vitest.dev) ∙ [Oxc](https://oxc.rs)

```sh
pnpm dev …            # run the CLI from source, e.g. pnpm dev stats
pnpm test             # run tests
pnpm style:check      # check formatting and lints
pnpm build            # compile to dist/, which bin/ris.mjs loads
pnpm sync-spec        # refresh the OpenAPI spec and regenerate API types
```

`pnpm sync-spec` uses the spec of a backend on `localhost:8080` if one is running, otherwise the published spec. The CLI also uses two `@Hidden` endpoints that the spec doesn't declare: `work-example` (for `ris leg versions`) and `translatedLegislation` (for `ris leg translations`).

## Credits

- Open source packages listed in [package.json](./package.json)

Thanks 🙏
