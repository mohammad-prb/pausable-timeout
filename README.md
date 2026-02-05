# pausable-timeout

A tiny utility to create a timeout you can **pause**, **resume**, or **execute immediately**.

Works in both **Node.js** and **browsers**.

## Install

```bash
npm i pausable-timeout
```

### Use with a CDN

```html
<!-- Current version -->
<script src="https://unpkg.com/pausable-timeout@1.0.0"></script>

<!-- Always the latest version -->
<script src="https://unpkg.com/pausable-timeout"></script>
```

## Usage

### ES Modules (recommended)

```javascript
import Timeout from "pausable-timeout";

const t = new Timeout(() => {
    console.log("Hello world!");
}, 3000);

// pause after 1 second
setTimeout(() => t.pause(), 1000);

// resume after another second
setTimeout(() => t.play(), 2000);
```

### CommonJS

```javascript
const Timeout = require("pausable-timeout").default;

const t = new Timeout(() => {
    console.log("fired!");
}, 3000);
```

## API

`new Timeout(handler, timeout)` Creates a new timeout.

- `handler: () => void` Function to run when the timer completes.
- `timeout: number` Duration in milliseconds.

The timer starts immediately when you construct the instance.

### Methods

| Method      | Returns | Description                                         |
|-------------|---------|-----------------------------------------------------|
| `play()`    | `void`  | Start or resume the timer.                          |
| `pause()`   | `void`  | Pause the timer.                                    |
| `execute()` | `void`  | Immediately execute the handler and stop the timer. |

> Calling `play()` multiple times without calling `pause()` will schedule multiple timeouts.
> A common pattern is to call `pause()` before `play()` if you want “restart”-like behavior.

## TypeScript

This package ships with TypeScript types (`.d.ts`) out of the box.

## Notes

- After calling `pause()`, the timer is stopped and the remaining time is reduced based on elapsed time.
- If the timer already fired, calling `pause()` or `play()` won’t “undo” it.
- This utility is meant for simple timing control; it’s not a full scheduler.

## Future Plans
The project is designed to be scalable. If you have any suggestions, feel free to contribute or create an issue.

## Contributions
We welcome contributions to expand this project. If you'd like to improve this project, please create a pull request.

## Support
If this project was helpful, please consider giving it a **star**. Your support helps us grow!
