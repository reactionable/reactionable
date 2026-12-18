import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";

import { TestWrapper } from "../testing/TestWrapper";
import { type ILinkProps, LinkAnchor } from "../ui/link/Link";
import { useUIContext } from "../ui/UI";
import { RouterLink } from "./RouterLink";

const meta: Meta<typeof RouterLink> = {
	title: "Core/Components/Router/RouterLink",
	component: RouterLink,
};

export default meta;

type Story = StoryObj<typeof RouterLink>;

export const BasicRouterLink: Story = {
	args: {
		Component: LinkAnchor,
		href: "/test",
		children: "Test",
	},
	render: (props) => (
		<TestWrapper>
			<RouterLink {...props} />
		</TestWrapper>
	),
};

function CustomAnchor({ children, ...props }: ComponentProps<"a">) {
	return (
		<a {...props} className="custom-component">
			<b>{children}</b>
		</a>
	);
}

function ContextLink(props: ILinkProps) {
	return useUIContext().useLink(props);
}

export const RouterLinkCustomComponent: Story = {
	...BasicRouterLink,
	args: { ...BasicRouterLink.args, Component: CustomAnchor },
};

export const BasicLinkInRouterLink: Story = {
	args: {
		href: "/test",
		children: "Test",
	},
	render: ({ href, children }) => (
		<TestWrapper>
			<ContextLink href={href}>{children}</ContextLink>
		</TestWrapper>
	),
};

export const RouterLinkCustomComponentInRouterLink: Story = {
	args: BasicLinkInRouterLink.args,
	render: ({ href, children }) => (
		<TestWrapper>
			<ContextLink href={href} Component={CustomAnchor}>
				{children}
			</ContextLink>
		</TestWrapper>
	),
};
