# PyCraft Computer

A fully functional Python programming environment running entirely within Minecraft Bedrock Edition.

## Overview

PyCraft Computer is an experimental Minecraft add-on that brings the Python programming language into the Minecraft world. It uses the native Minecraft Bedrock Script API and Skulpt, an open source Python interpreter written in JavaScript, to execute Python programs directly within Minecraft.

Unlike external Minecraft programming interfaces that require a separate Python installation, server, or network connection, PyCraft Computer executes Python within Minecraft's own scripting environment. The computer is accessible through both an interactive chat console and a graphical programming interface activated by interacting with a physical block.

The larger goal of this project is to create a fully immersive, programmable computer constructed primarily from native Minecraft components.

## Screenshots
<p align="left">
  <img src="images/LodestonePythonComputer.png" alt="Lodestone and blackstone button Python Computer" width="600">
  <br>
  <em>The PyCraft Computer in Minecraft Bedrock Edition using a lodestone and polished blackstone button.</em>
</p>

<p align="left">
  <img src="images/PythonDialog.png" alt="PyCraft dailog popup" width="600">
  <br>
  <em>The PyCraft Computer dialog when you press the blackstone button.</em>
</p>

<p align="left">
  <img src="images/PythonOutputConsole.png" alt="PyCraft output dialog" width="600">
  <br>
  <em>The PyCraft Computer dialog output when you run a command.</em>
</p>

<p align="left">
  <img src="images/ChatCommandConsole.png" alt="PyCraft output dialog" width="600">
  <br>
  <em>The PyCraft Computer chat command interface.</em>
</p>

<p align="left">
  <img src="images/ChatCommandOutput.png" alt="PyCraft output dialog" width="600">
  <br>
  <em>PyCraft output from running a command in the chat console.</em>
</p>

<p align="left">
  <img src="images/MultiLineChatCommands.png" alt="PyCraft output dialog" width="600">
  <br>
  <em>PyCraft multiline program input in the chat console.</em>
</p>

<p align="left">
  <img src="images/MultilineChatCommandOutput.png" alt="PyCraft output dialog" width="600">
  <br>
  <em>PyCraft multiline program output from the chat console. You can input multiline programs in the GUI dialog using "\n" to denote line breaks</em>
</p>

## Current Version

Version 1.1.0

The current version has been successfully tested in Minecraft Bedrock Edition for Windows.

### Implemented Features

- Embedded Skulpt 1.2.0 Python interpreter
- Python 3 language mode
- Skulpt standard library support
- Interactive command console
- Graphical Python source code editor
- Graphical program output window
- Multiline program execution
- Python exception and syntax error reporting
- Temporary program storage
- Physical computer activation using a Polished Blackstone Button
- JavaScript compatibility layer for the Minecraft scripting environment
- Local execution without external servers or services

## Project Goals

The long term goal of PyCraft Computer is to create a complete virtual computer system that players can construct, operate, and program entirely within Minecraft using native blocks wherever possible.

Rather than simply providing a programming interface through Minecraft dialog boxes, the project aims to make the computer a physical and functional part of the Minecraft world.

Planned features include:

### Physical Computer Components

- Lodestone processor
- Native block computer housing
- Redstone power switch
- Redstone lamp activity indicators
- Sign based text monitor
- Full color block based graphics display
- Giant walkable QWERTY keyboard using pressure plates
- Physical function keys for program execution and editing
- Storage devices represented by native Minecraft blocks
- Multiple independently operating computers

### Programming Environment

- Interactive Python shell with persistent variables
- Permanent named program storage
- Program loading, editing, and saving
- Improved multiline source code editing
- Python help system
- Program execution controls
- Computer boot sequence
- File management system

### Minecraft Python API

A custom Python module will provide programmatic access to the Minecraft world. Players will be able to write Python programs that interact with their surroundings, construct buildings, manipulate terrain, and control machinery.

Proposed functionality includes:

- Reading and writing blocks
- Retrieving player coordinates
- Accessing world information
- Constructing geometric objects
- Procedural terrain generation
- Entity detection and interaction
- Redstone input and output
- Programmable sensors
- Automated construction equipment
- Computer networking
- Event driven programming

For example, a future version might support the following program:

```python
import minecraft

for x in range(10):
    for y in range(10):
        minecraft.set_block(x, y + 64, 0, "glass")
```

### Graphics and Visualization

PyCraft Computer is also intended to serve as a platform for educational programming, mathematical visualization, and geospatial experimentation.

Planned capabilities include:

- Physical pixel displays
- Two dimensional graphics
- Three dimensional graphics
- Turtle graphics
- Mathematical surface generation
- Fractal visualization
- Cellular automata
- Digital elevation model visualization
- Geographic data visualization
- Procedural world generation

## Architecture

PyCraft Computer consists of several software layers:

```text
Minecraft Physical Computer
            |
Minecraft User Interface
            |
Minecraft Bedrock Script API
            |
JavaScript Compatibility Layer
            |
Skulpt Python Interpreter
            |
Python Standard Library
```

The Minecraft Script API provides access to the game environment, player interactions, graphical interfaces, and world events.

The JavaScript compatibility layer implements functionality normally available in web browsers but absent from the Minecraft scripting environment.

Skulpt compiles and executes Python code within that environment.

No external Python interpreter is required.

## Requirements

- Minecraft Bedrock Edition for Windows
- Minecraft version compatible with the Script API 2.0.0
- Minecraft Server API 2.0.0
- Minecraft Server UI API 2.0.0
- Skulpt 1.2.0

Minecraft Java Edition is not currently supported.

Experimental API features are not required for the current version.

## Installation

### 1. Locate the Minecraft development folder

Press Windows + R and enter the following path:

```text
%appdata%\Minecraft Bedrock\users\shared\games\com.mojang
```

Open the following directory:

```text
development_behavior_packs
```

Older installations of Minecraft Bedrock may use the following location instead:

```text
%localappdata%\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\games\com.mojang
```

### 2. Install the behavior pack

Download or clone this repository.

Create a folder named `PythonComputer` within the `development_behavior_packs` directory and copy the behavior pack files into it.

The resulting directory structure should look like this:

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

### 3. Install Skulpt

If the Skulpt distribution files are not included in the repository, download the following files:

https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js

https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js

Place both files in the `scripts` directory.

### 4. Create a development world

Because this behavior pack is experimental, it is strongly recommended you use a development world to try it out instead of a realm. Create a new Minecraft world using the following recommended settings:

| Setting | Recommended Value |
|---|---|
| Game Mode | Creative |
| Difficulty | Peaceful |
| World Type | Flat |
| Multiplayer | Off |
| Activate Cheats | On |
| Show Coordinates | On |

A flat Creative world is recommended for development and testing but is not required for normal operation.

Back up any existing world before installing the behavior pack.

### 5. Activate the behavior pack

Open the settings for your Minecraft world.

Navigate to:

```text
Behavior Packs > My Packs
```

Locate the behavior pack named `Python Computer` and select Activate.

Completely close and restart Minecraft after installing the behavior pack for the first time.

The behavior pack manifest enables the `script_eval` capability, which is required by Skulpt for dynamic JavaScript execution.

### 6. Verify the installation

Enter your Minecraft world.

After approximately five seconds, the following message should appear:

```text
Python Computer Online
Enter /scriptevent py:help
```

Open the Minecraft chat window and enter:

```text
/scriptevent py:exec print("Hello, Minecraft!")
```

The following output should appear:

```text
Hello, Minecraft!
```

You can also test standard library support using:

```text
/scriptevent py:exec import this
```

## Building a Computer

The current version requires only a Polished Blackstone Button to activate the graphical computer interface.

1. Construct a computer housing using any combination of native Minecraft blocks.
2. Place a Polished Blackstone Button on the computer.
3. Right-click the button.
4. Select Python Editor from the computer menu.
5. Enter a Python program.
6. Select Run Program.

The program output will appear in a separate window.

A Lodestone can optionally be incorporated into the computer housing to represent the processor.

At present, all Polished Blackstone Buttons in a world activate the computer interface. Future versions will restrict activation to properly configured computers.

## Graphical Interface

The current computer menu provides the following options:

| Option | Description |
|---|---|
| Python Editor | Enter, edit, and execute Python code |
| Last Output | Display the results of the previous execution |
| Clear Program | Clear the current source code and output |
| System Information | Display interpreter and environment information |
| Exit | Close the computer interface |

Source code is retained when returning from the output window to the editor.

## Chat Commands

Python programs can also be executed directly through the Minecraft chat console.

| Command | Description |
|---|---|
| `/scriptevent py:help` | Display available commands |
| `/scriptevent py:exec CODE` | Execute Python code |
| `/scriptevent py:add CODE` | Append a line to the current program |
| `/scriptevent py:list` | Display the current program |
| `/scriptevent py:run` | Execute the current program |
| `/scriptevent py:clear` | Clear the current program |
| `/scriptevent py:menu` | Open the graphical computer interface |
| `/scriptevent py:ui` | Test the graphical interface |

## Example Programs

### Hello World

```python
print("Hello, Minecraft!")
```

### Arithmetic

```python
print(123 * 456)
```

### Loops

```python
for i in range(10):
    print(i, i ** 2)
```

### List Comprehension

```python
print([x ** 2 for x in range(10)])
```

### Standard Library

```python
import math

print(math.pi)
print(math.sqrt(144))
```

### The Zen of Python

```python
import this
```

### Multiline Programs

The current graphical editor uses a single text input field. Multiline programs can be entered using `\n` to represent a newline.

For example:

```text
for i in range(10):\n    print(i, i**2)
```

The interpreter converts these sequences into newline characters before executing the program.

Multiline programs can also be constructed using the chat console:

```text
/scriptevent py:add x = 10
/scriptevent py:add y = 20
/scriptevent py:add print(x + y)
/scriptevent py:run
```

## Development

The primary application code is contained in the `scripts/main.js` file.

The `scripts/compatibility.js` file provides replacements for JavaScript functionality unavailable in the Minecraft scripting environment, including:

- Global object aliases
- setTimeout
- clearTimeout
- setInterval
- clearInterval
- performance.now

Minecraft's native scheduling functions are used to implement the timer functions.

After modifying JavaScript files, the behavior pack can generally be reloaded using the following Minecraft command:

```text
/reload
```

Changes to the behavior pack manifest may require completely restarting Minecraft.

## Troubleshooting

### The behavior pack does not appear

Verify the directory structure and make sure `manifest.json` is located at the root of the behavior pack directory.

Check that Windows has not appended a `.txt` extension to any JavaScript or JSON files.

### The computer does not start

Verify that the behavior pack is activated in the world settings and that both Skulpt distribution files are present.

Enable the Content Log GUI and Content Log File options under Minecraft's Creator settings to diagnose scripting errors.

### Dynamic JavaScript execution is unavailable

Verify that `manifest.json` contains the following capability:

```json
"capabilities": ["script_eval"]
```

Completely restart Minecraft after modifying the manifest.

### The physical computer does not open

Make sure the activation block is a Polished Blackstone Button rather than a Stone Button.

Test the graphical interface directly using:

```text
/scriptevent py:menu
```

Close the chat window after entering the command.

### Python programs appear to hang

The interpreter is configured with execution and yield limits to reduce the risk of long running Python programs interfering with Minecraft.

If necessary, exit and reload the world.

## Current Limitations

- Skulpt implements a subset of Python and its standard library rather than providing complete CPython compatibility.
- Native Python extension modules are not supported.
- Python variables do not persist between separate program executions.
- Source code and stored programs are lost when the behavior pack reloads.
- The graphical editor does not provide a native multiline text area.
- Escaped newline sequences inside Python string literals may be affected by the editor's newline conversion.
- Graphical output is limited to 4,000 characters.
- Direct manipulation of Minecraft blocks through Python has not yet been implemented.
- Physical monitors and keyboards are planned but not yet implemented.
- Multiplayer operation has not been extensively tested.
- Execution limits do not guarantee that every program will terminate safely.

## Development Roadmap

- [x] Create Minecraft behavior pack
- [x] Establish JavaScript execution
- [x] Enable dynamic JavaScript execution
- [x] Implement JavaScript compatibility layer
- [x] Integrate Skulpt
- [x] Execute Python programs
- [x] Support Python standard library imports
- [x] Implement interactive chat console
- [x] Implement graphical computer menu
- [x] Implement physical computer activation
- [x] Implement graphical Python editor
- [x] Implement graphical output window
- [ ] Implement persistent program storage
- [ ] Develop Minecraft Python API
- [ ] Implement physical text monitor
- [ ] Implement giant walkable keyboard
- [ ] Implement physical graphics display
- [ ] Implement Python graphics library
- [ ] Implement persistent interactive Python shell
- [ ] Support independent physical computers
- [ ] Implement computer networking
- [ ] Package distributable Minecraft add-on

## Dependencies and Resources

### Skulpt

An open source implementation of Python in JavaScript.

https://skulpt.org/

https://github.com/skulpt/skulpt

### Minecraft Bedrock Script API

Microsoft's official documentation for extending Minecraft Bedrock Edition using JavaScript.

https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/

### Python

https://www.python.org/

## License

PyCraft Computer is released under the MIT license.

Skulpt and any other third party dependencies retain their respective licenses. Their applicable license and copyright notices must be preserved when redistributing their source code or compiled distribution files.

## Disclaimer

PyCraft Computer is an independent experimental project and is not affiliated with, endorsed by, or sponsored by Mojang Studios or Microsoft.

The project is intended for educational purposes, experimentation, and creative programming within Minecraft.
