import type { Meta, StoryObj } from "@storybook/react-vite";

import type { ComponentProps } from "react";

import {
	IdentityContextProvider,
	type IUser,
	useIdentityProviderProps,
} from "../../../identity/Identity";
import { Header } from "./Header";

const meta: Meta<typeof Header> = {
	title: "Core/Components/UI/Layout/Header",
	component: Header,
};

export default meta;

type Story = StoryObj<typeof Header>;

export const BasicHeader: Story = {
	args: {
		brand: "Test Brand",
		navItems: [{ href: "/sample", children: "Sample link" }],
	},
};

export const HeaderWithIdentity: StoryObj<
	ComponentProps<typeof Header> & { user: IUser | null }
> = {
	args: {
		brand: "Test Brand",
		navItems: [{ href: "/sample", children: "Sample link" }],
	},
	argTypes: {
		user: {
			control: {
				type: "boolean",
			},
			mapping: {
				true: {
					id: "test-user-id",
					username: "Test user",
					attributes: { email: "test@test.com" },
				},
				false: null,
			},
		},
	},
	render: ({ user, ...props }) => (
		<IdentityContextProvider
			{...useIdentityProviderProps({
				identityProvider: "storybook",
				useFetchUser: () => ({
					loading: false,
					data: user,
					refetch: () => null,
				}),
			})}
		>
			<Header {...props} />
		</IdentityContextProvider>
	),
};
