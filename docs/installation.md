# Installation Guide

These instructions describe the Windows installation used to develop PyCraft Computer v1.1.0. Minecraft Java Edition is not supported. Other Bedrock platforms have not been tested.

## Requirements

- Minecraft Bedrock Edition for Windows, compatible with the manifest's minimum engine version of 1.21.80 and both stable API dependencies.
- `@minecraft/server` 2.0.0 and `@minecraft/server-ui` 2.0.0.
- Skulpt 1.2.0 and its standard library distribution.
- Permission to activate behavior packs and use commands in a test world.

No separate Python installation is needed. Experimental APIs were not required in the tested setup.

## Install the behavior pack

1. Back up any existing world before testing the add-on.
2. Download the repository using GitHub's Code > Download ZIP option, or clone it with Git.
3. Press Windows + R and enter:

   ```text
   %appdata%\Minecraft Bedrock\users\shared\games\com.mojang
   ```

   Older Windows installations may instead use:

   ```text
   %localappdata%\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\games\com.mojang
   ```

4. Open `development_behavior_packs` and create a folder named `PythonComputer`.
5. Copy `manifest.json` and the `scripts` folder into it. Avoid an extra nested repository directory.

The required runtime layout is:

```text
development_behavior_packs/
    PythonComputer/
        manifest.json
        scripts/
            main.js
            compatibility.js
            skulpt.min.js
            skulpt-stdlib.js
```

Documentation, screenshots, and examples are optional for installation.

If the Skulpt files are not bundled, download [skulpt.min.js](https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js) and [skulpt-stdlib.js](https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js) into `scripts`. Retain applicable third party license notices when redistributing these files.

## Configure a test world

Create a new world with Creative mode, Peaceful difficulty, Flat world type, multiplayer disabled, cheats enabled, and coordinates enabled. These are recommended development settings rather than mandatory settings for all uses.

In the world settings, open Behavior Packs > My Packs, select Python Computer, and activate it. Completely restart Minecraft before entering the world. Manifest changes, including the `script_eval` capability, may not take effect with `/reload` alone.

## Verify the installation

After approximately five seconds, chat should display `Python Computer Online`. Press T and enter:

```text
/scriptevent py:exec print("Chicken jockey!")
```

To test a standard library import:

```text
/scriptevent py:exec import this
```

To open the graphical interface directly:

```text
/scriptevent py:menu
```

Close chat and allow approximately three seconds for the menu to appear.

## Build a computer

Construct a housing using any native blocks. Place a **Polished Blackstone Button** on it. Right-click the button, select Python Editor, enter a program, and select Run Program. A Lodestone may be added as a decorative processor but is not required by this version.

For a multiline example, enter the following into the graphical editor as one line:

```text
for i in range(5, 0, -1):\n    print("Creeper exploding in", i)\nprint("BOOM!")
```

The countdown prints immediately and does not cause an explosion in the world.

## Troubleshooting

| Symptom | Action |
|---|---|
| Pack not listed | Check that the manifest is at the pack root and file extensions are correct. |
| No startup message | Check pack activation and the two Skulpt files. Restart Minecraft. |
| `eval` not defined | Check the top level manifest capability `"capabilities": ["script_eval"]` and restart Minecraft completely. |
| Button does not open menu | Verify the block is a Polished Blackstone Button, not a Stone Button. Try `py:menu` to isolate the interface. |
| Menu fails to open | Close chat and other interfaces. Try `/scriptevent py:ui`. |
| Bad input in multiline chat program | Leading spaces may be stripped by Minecraft. Use the graphical editor with escaped line breaks. |
| Changes not reflected | Use `/reload` for script changes; restart Minecraft if necessary. |

Enable Content Log GUI and Content Log File in Minecraft's Creator settings for additional diagnostics if available. During original development, the log directory was empty, so chat diagnostics were used successfully instead.

## Updating and removing

Back up the working pack and world before replacing files. Deactivate the pack in world settings before removing its folder. Programs are currently stored only in memory and are lost when the script reloads.

See [Architecture](architecture.md) for implementation details and [Roadmap](roadmap.md) for planned features.
