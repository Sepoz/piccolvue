import { type CreateAppFunction, createAppAPI, createRenderer } from "../runtime-core";
import { nodeOps } from "./nodeOps";
import { patchProp } from "./patchProp";

// Initialize the renderer with the DOM-specific node operations
const { render } = createRenderer({ ...nodeOps, patchProp });
const _createApp = createAppAPI(render);

export const createApp = ((...args) => {
	// (...args) forwards the arguments
	const app = _createApp(...args);
	const { mount: innerMount } = app;
	app.mount = (selector: string) => {
		const container = document.querySelector(selector);
		if (!container) return;
		innerMount(container);
	};

	return app;
}) as CreateAppFunction<Element>;