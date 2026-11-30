
import { world, system } from "@minecraft/server";
import {
    ActionFormData,
    ModalFormData
} from "@minecraft/server-ui";

import "./compatibility.js";

let Sk;
let ready = false;
let busy = false;
let program = [];
let source = 'print("Hello, Minecraft!")';
let output = "";
let lastOutput = "";

// Initialize Python interpreter

system.runTimeout(async () => {
    try {
        await import("./skulpt.min.js");
        await import("./skulpt-stdlib.js");

        Sk = globalThis.Sk;

        Sk.configure({
            __future__: Sk.python3,

            output: (text) => {
                if (output.length < 8000) {
                    output += text;
                }
            },

            read: (filename) => {
                const files = Sk.builtinFiles.files;

                if (files[filename] === undefined) {
                    throw new Error(
                        "File not found: " + filename
                    );
                }

                return files[filename];
            },

            execLimit: 2000,
            yieldLimit: 100
        });

        ready = true;

        world.sendMessage("Python Computer Online");
        world.sendMessage("Enter /scriptevent py:help");

    } catch (error) {
        world.sendMessage(
            "Startup Error: " + String(error)
        );
    }
}, 100);

// Execute Python code

async function execute(code, displayChat = true) {

    if (!ready) {
        return "Python is not ready.";
    }

    if (busy) {
        return "Python is already running.";
    }

    busy = true;
    output = "";

    try {
        await Sk.misceval.asyncToPromise(() =>
            Sk.importMainWithBody(
                "<stdin>", false, code, true
            )
        );

    } catch (error) {
        output += "\nPython Error:\n" + String(error);

    } finally {
        busy = false;
    }

    lastOutput = output || "Program completed. No output.";

    if (displayChat) {
        world.sendMessage(lastOutput);
    }

    return lastOutput;
}

// Pause between graphical forms

function pause(ticks = 5) {
    return new Promise(resolve => {
        system.runTimeout(resolve, ticks);
    });
}

// Python editor

async function openEditor(player) {

    const editor = new ModalFormData()
        .title("Python Editor")
        .textField(
            "Python source code (use \\n for new lines)",
            "print('Hello World')",
            {
                defaultValue: source.replace(/\n/g, "\\n")
            }
        )
        .submitButton("Run Program");

    const response = await editor.show(player);

    if (response.canceled) {
        return;
    }

    source = String(response.formValues[0])
        .replace(/\\n/g, "\n");

    const result = await execute(source, false);

    await pause();
    await showOutput(player, result);
}

// Display program output

async function showOutput(player, result) {

    const form = new ActionFormData()
        .title("Python Output")
        .body(result.slice(0, 4000))
        .button("Return to Editor")
        .button("Main Menu")
        .button("Exit");

    const response = await form.show(player);

    if (response.canceled) {
        return;
    }

    await pause();

    switch (response.selection) {

        case 0:
            await openEditor(player);
            break;

        case 1:
            await openComputer(player);
            break;
    }
}

// Computer main menu

async function openComputer(player) {

    try {
        const menu = new ActionFormData()
            .title("Python Computer")
            .body(
                "Python 3 | Skulpt 1.2.0\n" +
                "System: " + (ready ? "Online" : "Offline")
            )
            .button("Python Editor")
            .button("Last Output")
            .button("Clear Program")
            .button("System Information")
            .button("Exit");

        const response = await menu.show(player);

        if (response.canceled) {
            return;
        }

        await pause();

        switch (response.selection) {

            case 0:
                await openEditor(player);
                break;

            case 1:
                await showOutput(
                    player,
                    lastOutput || "No output available."
                );
                break;

            case 2:
                source = "";
                program = [];
                lastOutput = "";
                await openEditor(player);
                break;

            case 3:
                await showSystemInfo(player);
                break;

            case 4:
                break;
        }

    } catch (error) {
        player.sendMessage(
            "Computer Error: " + String(error)
        );
    }
}

// System information

async function showSystemInfo(player) {

    const form = new ActionFormData()
        .title("System Information")
        .body(
            "Python Computer v1.1\n\n" +
            "Interpreter: Skulpt 1.2.0\n" +
            "Language: Python 3 mode\n" +
            "Environment: Minecraft Bedrock\n" +
            "Execution: Local JavaScript\n" +
            "Status: " + (ready ? "Online" : "Offline")
        )
        .button("Main Menu")
        .button("Exit");

    const response = await form.show(player);

    if (!response.canceled &&
        response.selection === 0) {

        await pause();
        await openComputer(player);
    }
}

// Diagnostic UI test

async function testUI(player) {

    try {
        const form = new ActionFormData()
            .title("UI Test")
            .body("Testing the Minecraft interface.")
            .button("OK");

        const result = await form.show(player);

        player.sendMessage(
            "UI canceled: " + result.canceled
        );

        if (result.canceled) {
            player.sendMessage(
                "Reason: " + result.cancelationReason
            );
        }

    } catch (error) {
        player.sendMessage(
            "UI Error: " + String(error)
        );
    }
}

// Python console commands

system.afterEvents.scriptEventReceive.subscribe(event => {

    const command = event.id;
    const message = event.message;
    const player = event.sourceEntity;

    switch (command) {

        case "py:exec":
            execute(message);
            break;

        case "py:add":
            program.push(message);
            world.sendMessage(
                program.length + ": " + message
            );
            break;

        case "py:run":
            execute(program.join("\n"));
            break;

        case "py:list":
            if (program.length === 0) {
                world.sendMessage("Program is empty.");
            }

            program.forEach((line, i) => {
                world.sendMessage(
                    (i + 1) + ": " + line
                );
            });
            break;

        case "py:clear":
            program = [];
            source = "";
            lastOutput = "";
            world.sendMessage("Program cleared.");
            break;

        case "py:ui":
            if (player?.typeId === "minecraft:player") {
                system.runTimeout(() => {
                    testUI(player);
                }, 60);
            }
            break;

        case "py:menu":
            if (player?.typeId === "minecraft:player") {
                system.runTimeout(() => {
                    openComputer(player);
                }, 60);
            }
            break;

        case "py:help":
            world.sendMessage("Python Computer Commands");
            world.sendMessage("/scriptevent py:exec CODE");
            world.sendMessage("/scriptevent py:add CODE");
            world.sendMessage("/scriptevent py:run");
            world.sendMessage("/scriptevent py:list");
            world.sendMessage("/scriptevent py:clear");
            world.sendMessage("/scriptevent py:menu");
            world.sendMessage("/scriptevent py:ui");
            break;
    }
});

// Physical computer activation

world.afterEvents.playerInteractWithBlock.subscribe(event => {

    const player = event.player;
    const blockType = event.block.typeId;

    if (blockType !==
        "minecraft:polished_blackstone_button") {
        return;
    }

    system.runTimeout(() => {
        openComputer(player);
    }, 10);
});
