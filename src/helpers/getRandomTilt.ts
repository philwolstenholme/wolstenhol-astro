import { random } from "es-toolkit";

// A random lean of up to `max` degrees either way, for things that should look
// like they were stuck down by hand. Unlike getRandomRotation, which picks from
// the reading list's fixed set, this suits larger cards that need a gentler
// angle to stay readable.
export const getRandomTilt = (max: number): string => `${random(-max, max).toFixed(2)}deg`;
