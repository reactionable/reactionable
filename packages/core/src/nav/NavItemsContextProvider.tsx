import type {
	ComponentType,
	Context,
	PropsWithChildren,
	ReactElement,
} from "react";

import { createProvider, type IProviderProps } from "../app/Provider";
import type { INavItemProps, INavItemsProps } from "./NavItem";
import {
	type INavItemsProviderProps,
	useNavItemsProviderProps,
} from "./NavItemsProviderProps";

type INavItemsContextProvider<
	NavItemsProps extends INavItemsProps<INavItemProps>,
> = ComponentType<
	PropsWithChildren<Partial<INavItemsProviderProps<NavItemsProps>>>
>;

export type INavItemsContextProviderResult<
	NavItemsProps extends INavItemsProps<INavItemProps>,
> = {
	NavItemsContext: Context<
		IProviderProps<INavItemsProviderProps<NavItemsProps>>
	>;
	useNavItemsContext: () => INavItemsProviderProps<NavItemsProps>;
	NavItemsContextProvider: INavItemsContextProvider<NavItemsProps>;
};

function NavItemsContextProvider<
	NavItemsProps extends INavItemsProps<INavItemProps>,
>(
	NavItemsContext: Context<INavItemsProviderProps<NavItemsProps>>,
	{
		children,
		...props
	}: PropsWithChildren<Partial<INavItemsProviderProps<NavItemsProps>>>,
): ReactElement {
	const value = useNavItemsProviderProps<NavItemsProps>(props);
	return <NavItemsContext value={value}>{children}</NavItemsContext>;
}

export function createNavItemsContextProvider<
	NavItemsProps extends INavItemsProps<INavItemProps>,
>(
	props?: Partial<INavItemsProviderProps<NavItemsProps>>,
): INavItemsContextProviderResult<NavItemsProps> {
	let navItemsStorage: NavItemsProps["navItems"] = [];

	const navItemsProviderProps = {
		navItems: navItemsStorage,
		setNavItems: (navItems: NavItemsProps["navItems"]) => {
			navItemsStorage = navItems;
		},
		...props,
	} as INavItemsProviderProps<NavItemsProps>;

	const { Context: NavItemsContext, useContext: useNavItemsContext } =
		createProvider<INavItemsProviderProps<NavItemsProps>>(
			navItemsProviderProps,
		);

	return {
		NavItemsContext,
		useNavItemsContext,
		NavItemsContextProvider: (NavItemsContextProvider<NavItemsProps>).bind(
			null,
			NavItemsContext,
		),
	};
}
