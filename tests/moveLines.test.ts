import type { Editor } from "obsidian";
import { expect, test } from "vitest";
import { moveLines } from "../src/moveLines";
import { FakeEditor } from "./fakeObsidian";

const run = (f: FakeEditor, action: (e: Editor) => void) => { action(f as unknown as Editor); return f; };

test("moving lines, also at the start and end of a note", () => {
	const block = (from: number, to: number) => new FakeEditor("a\nb\nc\nd", { line: from, ch: 0 }, { line: to, ch: 1 });
	expect(run(block(2, 3), (e) => moveLines(e, -1)).text).toBe("a\nc\nd\nb");
	expect(run(block(1, 2), (e) => moveLines(e, 1)).text).toBe("a\nd\nb\nc");
	expect(run(block(1, 1), (e) => moveLines(e, -1)).text).toBe("b\na\nc\nd");
	expect(run(block(0, 1), (e) => moveLines(e, -1)).text).toBe("a\nb\nc\nd");
	expect(run(block(2, 3), (e) => moveLines(e, 1)).text).toBe("a\nb\nc\nd");
	expect(run(block(2, 3), (e) => moveLines(e, -1)).selected()).toBe("c\nd");
});
