# Line Swapper

Moves the current line, or all selected lines, up or down in Obsidian. Set hotkeys for its two commands, or add them to the toolbar on a phone.

## Development

You need [Node.js](https://nodejs.org) 22 or newer.

- `npm install` once.
- `npm test` runs the tests, `npm run build` makes `main.js`.
- `npm run dev` rebuilds on every change. Put the path of a **test vault** into a file named `.vault-path`, and it also copies the plugin there. With the Hot Reload plugin, Obsidian then reloads it by itself.
- To release, raise the version with `npm version patch`, then push the tag. GitHub builds the release, and [BRAT](https://github.com/TfTHacker/obsidian42-brat) can install it on PC and phone.
