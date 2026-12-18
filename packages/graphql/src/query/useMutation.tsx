import type {
	ApolloCache,
	ApolloClient,
	TypedDocumentNode,
} from "@apollo/client/core";
import type { Unmasked } from "@apollo/client/masking";
import { useMutation as useMutationHook } from "@apollo/client/react";
import {
	extractGqlData,
	type IData,
	type IVariables,
	stringToGQL,
} from "../Client";

export type IMutationOptions<
	TData = IData,
	TVariables extends IVariables = IVariables,
> = Omit<ApolloClient.MutateOptions<TData, TVariables>, "mutation">;

export type IMutationFunctionOptions<
	TData = IData,
	TVariables extends IVariables = IVariables,
> = useMutationHook.MutationFunctionOptions<TData, TVariables>;

export type IMutationHookOptions<
	TData extends IData = IData,
	TVariables extends IVariables = IVariables,
> = useMutationHook.Options<TData, TVariables>;

export type IUseMutationResult<
	TData = IData,
	TVariables extends IVariables = IVariables,
> = ReturnType<typeof useMutation<TData, TVariables>>;

export function useMutation<
	TData extends IData = IData,
	TVariables extends IVariables = IVariables,
>(mutation: string, options?: IMutationHookOptions<TData, TVariables>) {
	const gqlQuery: TypedDocumentNode<TData, TVariables> = stringToGQL(mutation);

	const update = options?.update;

	// Hook options may include partial variables, but no variable is guaranteed here.
	const mutationOptions: useMutationHook.Options<
		TData,
		TVariables,
		ApolloCache,
		Record<never, never>
	> = {
		...options,
		update: update
			? (cache, { data, ...response }, context) =>
					update(
						cache,
						{ ...response, data: extractGqlData<Unmasked<TData>>(data) },
						context,
					)
			: undefined,
	};
	const [mutate, { error, data, ...result }] = useMutationHook(
		gqlQuery,
		mutationOptions,
	);

	return {
		mutate: async (...args: Parameters<typeof mutate>) => {
			const { data, ...result } = await mutate(...args);
			return {
				...result,
				data: extractGqlData<TData>(data),
			};
		},
		data:
			result.called && !result.loading && !error
				? extractGqlData<TData>(data)
				: undefined,
		error,
		...result,
	};
}
