# obnoxious-log ![TypeScript heart icon](https://img.shields.io/badge/♡-%23007ACC.svg?logo=typescript&logoColor=white)

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![Codecov][codecov-src]][codecov-href]
[![Bundlejs][bundlejs-src]][bundlejs-href]
[![jsDocs.io][jsDocs-src]][jsDocs-href]

Log a message and play a beep. In Node.js the beep uses the terminal bell. Browsers can block audio until the user interacts with the page.

## Usage

```sh
pnpm add obnoxious-log
```

```ts
import obnoxiousLog from 'obnoxious-log'

obnoxiousLog('Build finished', { duration: 42 })
```

Run `pnpm play` to test the source in a browser or `pnpm play:useBuild` to try the packaged entry. Click the button to log a message and play a 100 ms tone.

## Releasing

Maintainers can run [Release](https://github.com/NamesMT/obnoxious-log/actions/workflows/release.yml) on `main` with a higher version such as `1.2.3` or `1.2.3-rc.1`. Select **dry-run** to test the build, version bump and release notes without pushing or publishing.

Before the first live run, configure npm trusted publishing for this repository and `release.yml`. The workflow pushes the release commit and tag together, creates the GitHub release and publishes to npm. Prereleases use the `next` tag.

For an interrupted upload, check the exact version on npm and any pending approvals. Once you confirm publication failed, run **Release** on `main` with the existing version and **publish-only**. Combine it with **dry-run** to validate without uploading. Only the workflow and npm repository URL may differ from the tag.

## License [![License][license-src]][license-href]
[MIT](./LICENSE) License © 2023 [NamesMT](https://github.com/NamesMT)

<!-- Badges -->

[npm-version-src]: https://img.shields.io/npm/v/obnoxious-log?labelColor=18181B&color=F0DB4F
[npm-version-href]: https://npmjs.com/package/obnoxious-log
[npm-downloads-src]: https://img.shields.io/npm/dm/obnoxious-log?labelColor=18181B&color=F0DB4F
[npm-downloads-href]: https://npmjs.com/package/obnoxious-log
[codecov-src]: https://img.shields.io/codecov/c/gh/namesmt/obnoxious-log/main?labelColor=18181B&color=F0DB4F
[codecov-href]: https://codecov.io/gh/namesmt/obnoxious-log
[license-src]: https://img.shields.io/github/license/namesmt/obnoxious-log.svg?labelColor=18181B&color=F0DB4F
[license-href]: https://github.com/namesmt/obnoxious-log/blob/main/LICENSE
[bundlejs-src]: https://img.shields.io/bundlejs/size/obnoxious-log?labelColor=18181B&color=F0DB4F
[bundlejs-href]: https://bundlejs.com/?q=obnoxious-log
[jsDocs-src]: https://img.shields.io/badge/Check_out-jsDocs.io---?labelColor=18181B&color=F0DB4F
[jsDocs-href]: https://www.jsdocs.io/package/obnoxious-log
