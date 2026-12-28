# Kit Convert

A tiny JavaScript library for length and temperature conversions. It has no runtime dependencies.

```js
import { convert } from './index.mjs';

convert(5, 'km', 'm');  // 5000
convert(77, 'F', 'C');  // 25
```

Use a finite number and two case-sensitive unit codes from the same row.

| Quantity | Unit codes |
| --- | --- |
| Length | `mm`, `cm`, `m`, `km`, `in`, `ft`, `yd`, `mi` |
| Temperature reading | `C`, `F`, `K` |

The library uses international lengths and standard floating-point arithmetic. It converts temperature readings, including offsets. It does not validate physical bounds. Invalid numbers raise a `TypeError`. Unknown units and mixed quantities raise a `RangeError`.

## Run the tests

From the project root with Node.js 24 and npm installed, run these commands in a terminal.

```sh
node --test tests/convert.test.mjs
npm pack --dry-run --ignore-scripts --offline
```

On Windows PowerShell, use `npm.cmd` if your execution policy blocks `npm.ps1`. No dependency installation is needed.

## Packaging exercise

This sample project was built to test reuse of [Pack Canary](https://github.com/Deeksha-indomite/pack-canary). The repository includes a [unit catalog](units.json) and [worked examples](examples.json). The initial package ships only the library and standard npm metadata, README and license.

The exercise is to include both JSON datasets in the package without accidentally including a developer's Git-ignored `credentials.json`. The broad-pattern mistake is planted deliberately. Pack Canary uses harmless stand-ins in temporary directories. No credential file is needed. Use dry runs only and do not publish this sample.

Created with assistance from OpenAI Codex. [MIT license](LICENSE).
