# Development Roadmap

## Vision

PyCraft Computer aims to become a programmable computer that players can construct and operate within Minecraft Bedrock Edition using native Minecraft components wherever practical. Skulpt executes Python within the behavior pack, while physical blocks provide input, output, and simulated hardware.

## v1.1.0: Working Python computer

The following features were demonstrated during development on Windows:

- [x] Behavior pack and JavaScript compatibility layer
- [x] Dynamic JavaScript evaluation
- [x] Skulpt 1.2.0 and standard library imports
- [x] Interactive chat commands
- [x] Physical activation with a Polished Blackstone Button
- [x] Graphical menu, editor, and output window
- [x] Multiline execution through the graphical editor

### Known issues and maintenance

- [ ] Preserve indentation in multiline chat programs.
- [ ] Distinguish literal escaped newlines in strings from editor line separators.
- [ ] Restrict activation to designated computers rather than every Polished Blackstone Button.
- [ ] Improve output truncation and execution safeguards.
- [ ] Test cancellation, repeated interactions, and multiplayer state isolation.
- [ ] Keep the known working release available before major changes.

## Proposed milestones

Version numbers and ordering below are provisional.

| Version | Milestone |
|---|---|
| v1.2.0 | Physical text monitor |
| v1.3.0 | Giant walkable keyboard |
| v1.4.0 | Persistent program storage |
| v1.5.0 | Minecraft Python API |
| v1.6.0 | Physical graphics display |
| v1.7.0 | Python graphics and turtle libraries |
| v2.0.0 | Integrated physical computer system |

### Physical text monitor

Use a grid of native wall signs mounted on a dark backing. Investigate sign text updates, glowing text, scrolling, wrapping, and readable character capacity. Begin with a small prototype before expanding the display. Success means Python output is visible in the world without opening a dialog.

### Giant walkable keyboard

Build a floor keyboard using native blocks and pressure plates. Start with six keys: A, B, C, Space, Backspace, and Enter. Map pad coordinates to input, detect entry transitions, and prevent duplicate characters while standing on a key. Provide walkways or a selection mechanism so crossing the keyboard does not accidentally type unwanted characters.

Expand to a QWERTY style layout with digits, Python punctuation, Shift, indentation, Run, Clear, Save, and Load. A two by two block key size is a proposed starting point. Keep chat and graphical input available for longer programs.

### Persistent storage

Investigate world dynamic properties for named programs and computer configuration. Define a storage format, validate capacity limits, and test persistence across world reloads. Give each configured computer an independent identity and storage namespace.

### Minecraft Python API

Create a custom `minecraft` module that exposes a controlled interface to player coordinates, block queries, block placement, geometric construction, and eventually sensors and redstone. Validate coordinates, block identifiers, and operation limits. Batch large world edits and test in a disposable world.

Proposed interface (not implemented):

```python
import minecraft

print(minecraft.get_position())
minecraft.set_block(10, 64, 20, "glass")
```

### Physical graphics display

Prototype a small colored concrete pixel grid, then evaluate a proposed 32 by 24 display. Implement a framebuffer, coordinate mapping, palette, and batched updates. Measure performance before adding animation.

### Graphics and educational programming

Implement drawing primitives, text rendering, turtle graphics, mathematical surfaces, fractals, cellular automata, and geospatial visualization. These capabilities depend on the world and display APIs.

### Integrated computer

Combine physical displays, keyboard, Lodestone processor representation, redstone activity indicators, and native storage components. Explore a boot sequence, persistent interactive shell, independent computers, networking, and distributable add-on packaging.

## Design principles

- Prefer native Minecraft blocks over custom textures or external software.
- Keep Python execution local to Minecraft.
- Preserve a working version before refactoring.
- Test new features independently in a private development world.
- Keep resource usage bounded and protect existing builds from unintended edits.
- Document limitations and distinguish working features from proposals.

See [Architecture](architecture.md) and [Installation](installation.md).
