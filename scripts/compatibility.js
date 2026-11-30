
import { system } from "@minecraft/server";

globalThis.global = globalThis;
globalThis.window = globalThis;
globalThis.self = globalThis;

globalThis.setTimeout = (fn, ms = 0, ...args) => {
    return system.runTimeout(
        () => fn(...args),
        Math.max(1, Math.ceil(ms / 50))
    );
};

globalThis.clearTimeout = (id) => {
    system.clearRun(id);
};

globalThis.setInterval = (fn, ms = 0, ...args) => {
    return system.runInterval(
        () => fn(...args),
        Math.max(1, Math.ceil(ms / 50))
    );
};

globalThis.clearInterval = (id) => {
    system.clearRun(id);
};

globalThis.performance = {
    now: () => Date.now()
};
