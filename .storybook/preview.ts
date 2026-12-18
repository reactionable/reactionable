import type { Preview } from "@storybook/react-vite";
import theme from "./theme";

const preview: Preview = {
	tags: ["autodocs"],
	parameters: {
		docs: {
			theme,
			toc: true,
		},
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
	},
};

export default preview;
