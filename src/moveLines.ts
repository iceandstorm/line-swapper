import type { Editor } from "obsidian";

/** Moves the current line, or all lines the selection touches, one line up or down. */
export function moveLines(editor: Editor, direction: -1 | 1) {
	const { anchor, head } = editor.listSelections()[0];
	const from = Math.min(anchor.line, head.line);
	const to = Math.max(anchor.line, head.line);
	const first = direction < 0 ? from - 1 : from;
	const last = direction < 0 ? to : to + 1;
	if (first < 0 || last >= editor.lineCount()) return;

	const lines: string[] = [];
	for (let i = first; i <= last; i++) lines.push(editor.getLine(i));
	if (direction < 0) lines.push(lines.shift() as string);
	else lines.unshift(lines.pop() as string);

	// One single change, so that one undo takes it back.
	editor.replaceRange(lines.join("\n"), { line: first, ch: 0 }, { line: last, ch: editor.getLine(last).length });

	if (from === to) editor.setCursor({ line: from + direction, ch: head.ch });
	else editor.setSelection({ line: from + direction, ch: 0 }, { line: to + direction, ch: editor.getLine(to + direction).length });
}
