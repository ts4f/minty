# Minty Glossary

**Declaration**: the place where a function, method, class or field is defined (`betOnPony(...) {`, `class Bet`).

**Call**: a use of a function or method, with or without parentheses (`inject(...)`, `this.betFailed.set(...)`, `expect(cart.add)`).
_Avoid_: invocation

**Type name**: the name of a class, interface, enum or type alias, wherever it appears: annotations, imports, `new`, `extends`, generic arguments.

**Built-in type**: a type the language provides as a word, not a name you declared (`void`, `boolean`, `string`, `number`).
_Avoid_: primitive (because `void` and `any` aren't primitives)

**Type parameter**: a generic placeholder declared by the code (`T` in `pick<T>`). It is different from a type name used as a generic argument (`User` in `Promise<User>`).

**Field**: a property declared on a class (`private readonly raceService = ...`).

**Object key**: a key in an object literal (`imports:` in `@Component({...})`, `{ id: 1 }`). TypeScript reports it with the same token as a field declaration.
_Avoid_: property (in prose, keep that for member access and fields)

**Signal field**: a field whose value is an Angular signal (`signal(...)`, `input(...)`, `computed(...)`).

**HTML tag**: an element name defined by HTML (`div`, `button`).

**Component tag**: an element name in a template that refers to a component (`app-pony`).
_Avoid_: custom element

## UI surfaces

**Modern UI**: VS Code's islands layout (`workbench.experimental.modernUI`). The layout without it is **classic UI**.
_Avoid_: new UI

**Island**: a separately framed surface in modern UI: the sidebar, activity bar, editor and panel. Minty colors them `chrome` and `bg`.

**Shell**: the window background around the islands in modern UI. The title bar and status bar share its color, the palette's `shell`, in both modern and classic UI.
_Avoid_: frame, window background

## Themes

**Variant**: one color theme the Minty extension ships, picked by name in VS Code's theme picker. **Minty** is the dark variant; **Minty Light** is the light one.
_Avoid_: flavor, edition
