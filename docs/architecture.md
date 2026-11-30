# PyCraft Computer Architecture

## Overview

PyCraft Computer v1.1.0 embeds Skulpt 1.2.0 in a Minecraft Bedrock behavior pack. Python executes within Minecraft's JavaScript scripting environment without an external Python installation, server, or network connection at runtime.

## Software layers

```mermaid
flowchart TD
    A[Polished Blackstone Button] --> B[Minecraft UI forms]
    C[Chat script events] --> D[Application: main.js]
    B --> D
    D --> E[Skulpt interpreter]
    F[JavaScript compatibility layer] --> E
    G[Skulpt standard library] --> E
    E --> H[Captured output and exceptions]
    H --> B
    H --> C
```

| File | Responsibility |
|---|---|
| `manifest.json` | Registers the behavior pack, script entry point, API dependencies, and `script_eval` capability. |
| `scripts/main.js` | Initializes Skulpt, executes Python, handles chat commands, captures output, and manages the graphical interface. |
| `scripts/compatibility.js` | Supplies global object aliases, timer functions, and a performance clock. |
| `scripts/skulpt.min.js` | Third party Python interpreter. |
| `scripts/skulpt-stdlib.js` | Third party Python standard library implementation. |

## Initialization

The application imports the compatibility layer before dynamically importing Skulpt and its standard library. Skulpt is configured for Python 3 mode with output and file reading callbacks. Once initialization succeeds, the application announces that the computer is online.

The compatibility layer maps browser style timers to Minecraft's scheduling API. At the nominal rate of 20 game ticks per second, a 50 millisecond interval corresponds to one tick. The `script_eval` manifest capability enables dynamic JavaScript evaluation required by Skulpt.

## Program execution

Both the graphical editor and chat console use the same execution function. Skulpt compiles Python and executes it through its asynchronous evaluation interface. The application captures printed output and exceptions. A busy flag prevents concurrent interpreter executions.

The interpreter is configured with an execution limit of 2,000 milliseconds and a yield limit of 100 milliseconds. These settings help manage execution but are not a guarantee against game stalls or excessive resource use.

## User interfaces

The chat console receives commands through `system.afterEvents.scriptEventReceive`. The graphical interface uses `ActionFormData` for menus and output and `ModalFormData` for source code entry.

The physical activation handler listens for block interaction events and filters for `minecraft:polished_blackstone_button`. It opens the menu after a short scheduling delay. All buttons of this type currently act as computer controls.

The graphical editor uses a single text field. Literal `\n` sequences are converted into line breaks before execution. This also affects escaped newlines inside Python string literals. Chat commands may strip leading indentation, so the graphical editor is preferable for indented programs.

## Application state

The current implementation keeps the editor source, chat program buffer, last output, and interpreter status in JavaScript memory. The graphical editor and chat program buffer are separate. State is shared within the running script and is not permanently saved. Python variables do not persist between separate executions.

Captured output is approximately capped at 8,000 characters, and the graphical display shows at most 4,000 characters. A single output callback or an exception can exceed the capture threshold.

## Planned physical architecture

The future computer will use native Minecraft components wherever possible: a Lodestone processor, pressure plate keyboard, sign based text display, colored block graphics display, redstone controls, and simulated storage. These are proposed interfaces backed by software, not physical processors executing Python independently of the behavior pack.

Future development should separate interpreter, interface, hardware, storage, and Python module code as functionality grows. See [Roadmap](roadmap.md).

## References

- [Minecraft Script API](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/)
- [Skulpt](https://github.com/skulpt/skulpt)
- [Installation](installation.md)
