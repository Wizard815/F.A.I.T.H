import type { Tool } from "../connectors/types.js";

/** A small calculator, offered when a question has a sum in it: the small model got most of them wrong
 *  in its head (live test 2026-12-31: gas for a trip "$2.70", it was $24.87). Its own parser: nothing is ever run as code. */
export const CALCULATE = "calculate";

const SUM = /\d\s*(?:[+*×÷^%]|\/\s*\d|-\s*\$?\d|x\s+\d)|\d.*\b(?:percent|times|plus|minus|divided|multiplied|squared|tip|tax|split|off|per|mpg|each|cost|double|triple|half|recipe|serves?|tablespoons?|teaspoons?|cups?|ounces?|pounds?|grams?|kilos?|miles?|kilomet\w+|celsius|fahrenheit|feet|inches|met(?:er|re)s|gallons?|lit(?:er|re)s?)\b|\b(?:how (?:much|many|long)|what(?:'s| is)|convert|percent of)\b.*\d/i;
// A mix ratio ("1 part each?") is no sum: offered the calculator, the small model rambled about not using it.
export const hasSum = (text: string) => SUM.test(text) && !/\bratio\b.*\bparts?\b/i.test(text);

const FUNCS: Record<string, (x: number) => number> = { sqrt: Math.sqrt, round: Math.round, floor: Math.floor, ceil: Math.ceil, abs: Math.abs };

/** + - * / ^, brackets, "18% of 64.50", mixed numbers ("2 3/4"), $ and thousands commas. */
export function evaluate(expression: string): number {
  const s = String(expression).toLowerCase().replace(/[$\s]+/g, " ").replace(/(\d),(?=\d{3}\b)/g, "$1").replace(/×/g, "*").replace(/÷/g, "/")
    .replace(/\b(\d+) (\d+)\/(\d+)\b/g, "($1+$2/$3)").replace(/%\s*of\b/g, "/100*").replace(/%/g, "/100").replace(/\bx\b/g, "*");
  const tokens = s.match(/\d+(?:\.\d+)?|\.\d+|[a-z]+|\S/g) ?? [];
  let i = 0, depth = 0;
  const bad = () => new Error(`I can't work out "${expression}". Use only numbers, + - * / ^ and brackets.`);
  const sum = (): number => { let v = product(); while (tokens[i] === "+" || tokens[i] === "-") v = tokens[i++] === "+" ? v + product() : v - product(); return v; };
  const product = (): number => { let v = signed(); while (tokens[i] === "*" || tokens[i] === "/") v = tokens[i++] === "*" ? v * signed() : v / signed(); return v; };
  const signed = (): number => { if (++depth > 100) throw bad(); const v = tokens[i] === "-" ? (i++, -signed()) : tokens[i] === "+" ? (i++, signed()) : power(); depth--; return v; };
  const power = (): number => { const v = atom(); return tokens[i] === "^" ? (i++, v ** signed()) : v; };
  const atom = (): number => {
    const t = tokens[i++];
    if (t === "(") { const v = sum(); if (tokens[i++] !== ")") throw bad(); return v; }
    if (t && Object.hasOwn(FUNCS, t) && tokens[i] === "(") return FUNCS[t](atom());
    if (t && /^[\d.]/.test(t)) return Number(t);
    throw bad();
  };
  if (!tokens.length || tokens.length > 200) throw bad();
  const v = sum();
  if (i !== tokens.length || !Number.isFinite(v)) throw bad();
  return Number(v.toPrecision(12));
}

export const calculator: Tool = {
  name: CALCULATE, connector: "faith", write: false,
  description: "Work out a sum exactly. Always use it for arithmetic, percentages, tips, tax, unit and recipe conversions: never work sums out yourself.",
  parameters: { type: "object", properties: { expression: { type: "string", description: "Numbers with + - * / ^ and brackets, e.g. \"129.99*0.85*1.06\" or \"212/26*3.05\"." } }, required: ["expression"], additionalProperties: false },
  run: async (a: any) => { try { return { result: evaluate(a?.expression) }; } catch (e: any) { return { error: e.message }; } },
};

/** "350 F in celsius": converted here, handed to the model with the question. The small model picked the
 *  wrong formula with the calculator (live test 2026-12-31: 194 and 226, it is 176.7). */
export function tempNote(text: string): string | undefined {
  const m = text.match(/(-?\d+(?:\.\d+)?)\s*(?:°\s*|degrees?\s+)?(fahrenheit|celsius|centigrade|[fc])\b\s+(?:in(?:to)?|to|as)\s+(?:degrees?\s+)?°?\s*(fahrenheit|celsius|centigrade|[fc])\b/i);
  if (!m) return undefined;
  const from = m[2][0].toLowerCase() === "f" ? "F" : "C", to = m[3][0].toLowerCase() === "f" ? "F" : "C", n = Number(m[1]);
  if (from === to) return undefined;
  const out = Math.round((to === "C" ? (n - 32) * 5 / 9 : n * 9 / 5 + 32) * 10) / 10;
  return `[${n}°${from} = ${out}°${to}, already worked out.]`;
}
