import { defineMain } from "@storybook/react-vite/node";
import remarkGfm from "remark-gfm";

export default defineMain({
	framework: "@storybook/react-vite",
	stories: [
		"../stories/**/*.mdx",
		"../packages/*/src/**/*.mdx",
		"../packages/*/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
	],
	storySorts: [["Reactionable", ["Home"], "Core"]],
	addons: [
		"@chromatic-com/storybook",
		{
			name: "@storybook/addon-docs",
			options: {
				mdxPluginOptions: {
					mdxCompileOptions: {
						remarkPlugins: [remarkGfm],
					},
				},
			},
		},
	],
	staticDirs: ["./public"],
});
