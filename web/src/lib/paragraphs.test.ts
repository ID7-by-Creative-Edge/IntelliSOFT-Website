import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { paragraphsOf } from "./paragraphs.ts";

const sentence = (n: number) => `Sentence number ${n} is written here with enough words to take some room on the line.`;

describe("paragraphsOf", () => {
  it("returns nothing for empty or missing text", () => {
    assert.deepEqual(paragraphsOf(""), []);
    assert.deepEqual(paragraphsOf(undefined), []);
    assert.deepEqual(paragraphsOf(null), []);
  });

  it("splits at blank lines and keeps short paragraphs whole", () => {
    assert.deepEqual(paragraphsOf("One short one.\n\nAnother short one."), ["One short one.", "Another short one."]);
  });

  it("breaks a long paragraph at sentence ends without changing a word", () => {
    const text = [1, 2, 3, 4, 5, 6, 7, 8].map(sentence).join(" ");
    const parts = paragraphsOf(text);
    assert.ok(parts.length >= 2);
    assert.equal(parts.join(" "), text);
    for (const part of parts) assert.ok(part.length <= 420, `${part.length}`);
    for (const part of parts) assert.match(part, /\.$/);
  });

  it("does not break inside a link or a sentence without an end", () => {
    const long = `${"word ".repeat(100)}[the registry](https://app.example.org/a/10287) is listed.`;
    assert.equal(paragraphsOf(long).length, 1);
  });

  it("leaves a paragraph just under the limit alone", () => {
    const text = `${sentence(1)} ${sentence(2)} ${sentence(3)} ${sentence(4)}`;
    assert.ok(text.length <= 420);
    assert.deepEqual(paragraphsOf(text), [text]);
  });
});
