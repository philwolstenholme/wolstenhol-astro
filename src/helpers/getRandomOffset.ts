import { randomInt } from "es-toolkit";

// A random background/mask position for the repeating textures in
// materials.css, so that two cards (or headings) next to each other don't
// share the same creases or worn patches.
export const getRandomOffset = (): string => `${randomInt(512)}px ${randomInt(512)}px`;
