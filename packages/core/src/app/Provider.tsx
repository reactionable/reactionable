import {
	type ComponentType,
	type Context,
	createContext,
	type PropsWithChildren,
	use,
} from "react";

type IProviderExtraProps = Record<string, unknown>;

type IProviderComponent<
	ExtraProps extends IProviderExtraProps = IProviderExtraProps,
> = ComponentType<Partial<ExtraProps>>;

export type IProviderProps<
	ExtraProps extends IProviderExtraProps = IProviderExtraProps,
> = {
	Component?: IProviderComponent<ExtraProps>;
} & ExtraProps;

export type ICreateProviderResult<ProviderProps extends IProviderProps> = {
	Context: Context<ProviderProps>;
	ContextProvider: ComponentType<ProviderProps>;
	useContext: () => ProviderProps;
};

function ContextProvider<ProviderProps extends IProviderProps>(
	CreatedContext: Context<ProviderProps>,
	{ Component, children, ...props }: PropsWithChildren<ProviderProps>,
) {
	return (
		<CreatedContext value={props as ProviderProps}>
			{Component ? <Component {...props}>{children}</Component> : children}
		</CreatedContext>
	);
}

export function createProvider<
	ProviderProps extends IProviderProps = IProviderProps,
>(props: ProviderProps): ICreateProviderResult<ProviderProps> {
	const CreatedContext = createContext(props);
	return {
		Context: CreatedContext,
		ContextProvider: (ContextProvider<ProviderProps>).bind(
			null,
			CreatedContext,
		),
		useContext: () => use(CreatedContext),
	};
}
