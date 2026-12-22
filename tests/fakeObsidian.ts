/** Just enough of the Obsidian editor for the tests. */
export class Notice {}

type Pos = { line: number; ch: number };

export class FakeEditor {
	private anchor: Pos;
	private head: Pos;
	constructor(public text: string, anchor: Pos = { line: 0, ch: 0 }, head: Pos = anchor) { this.anchor = anchor; this.head = head; }
	private lines = () => this.text.split("\n");
	getValue = () => this.text;
	lineCount = () => this.lines().length;
	getLine = (n: number) => this.lines()[n];
	getCursor = () => this.head;
	setCursor = (pos: Pos) => { this.anchor = this.head = pos; };
	setSelection = (anchor: Pos, head: Pos) => { this.anchor = anchor; this.head = head; };
	listSelections = () => [{ anchor: this.anchor, head: this.head }];
	selected = () => this.text.slice(this.posToOffset(this.anchor), this.posToOffset(this.head));
	posToOffset = ({ line, ch }: Pos) => this.lines().slice(0, line).reduce((n, l) => n + l.length + 1, 0) + ch;
	offsetToPos = (offset: number) => {
		const before = this.text.slice(0, offset).split("\n");
		return { line: before.length - 1, ch: before[before.length - 1].length };
	};
	replaceRange = (text: string, from: Pos, to: Pos = from) => {
		this.text = this.text.slice(0, this.posToOffset(from)) + text + this.text.slice(this.posToOffset(to));
	};
	transaction = ({ changes }: { changes: { text: string; from: Pos; to: Pos }[] }) => {
		for (const c of [...changes].reverse()) this.replaceRange(c.text, c.from, c.to);
	};
}
