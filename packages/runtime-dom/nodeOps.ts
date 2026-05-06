import type { RendererOptions } from "piccolvue";

// Rendering options for DOM
export const nodeOps: Omit<RendererOptions, "patchProp"> = {
	createElement: (tagName) => {
		return document.createElement(tagName);
	},

	createText: (text: string) => {
		return document.createTextNode(text)
	},

	setElementText(node, text) {
		node.textContent = text
	},

	insert: (child, parent, anchor) => {
		parent.insertBefore(child, anchor || null)
	},
}