import { Plugin } from "obsidian";
import { moveLines } from "./moveLines";

export default class LineSwapperPlugin extends Plugin {
	onload() {
		this.addCommand({
			id: "swap-up",
			name: "Swap line or selection with the line above",
			icon: "arrow-up",
			editorCallback: (editor) => moveLines(editor, -1),
		});
		this.addCommand({
			id: "swap-down",
			name: "Swap line or selection with the line below",
			icon: "arrow-down",
			editorCallback: (editor) => moveLines(editor, 1),
		});
	}
}
