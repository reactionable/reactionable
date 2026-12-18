import type { ApolloClient, TypedDocumentNode } from "@apollo/client/core";
import { useQuery as useQueryHook } from "@apollo/client/react";

import {
	extractGqlData,
	type IData,
	type IVariables,
	stringToGQL,
} from "../Client";

export type IQueryOptions<
	TVariables extends IVariables = IVariables,
	TData = IData,
> = Omit<ApolloClient.QueryOptions<TData, TVariables>, "query">;

export type IQueryHookOptions<
	TData = IData,
	TVariables extends IVariables = IVariables,
> = useQueryHook.Options<TData, TVariables>;

export type IUseQueryResult<
	TData = IData,
	TVariables extends IVariables = IVariables,
> = Omit<useQueryHook.Result<TData, TVariables>, "data"> & {
	data: TData | undefined;
};

export function useQuery<
	TData = IData,
	TVariables extends IVariables = IVariables,
>(
	query: string,
	...options: Record<never, never> extends TVariables
		? [options?: IQueryHookOptions<TData, TVariables>]
		: [options: IQueryHookOptions<TData, TVariables>]
): IUseQueryResult<TData, TVariables> {
	const gqlQuery: TypedDocumentNode<TData, TVariables> = stringToGQL(query);
	const { data, error, ...result } = useQueryHook(gqlQuery, ...options);

	return {
		data: !result.loading && !error ? extractGqlData<TData>(data) : undefined,
		error,
		...result,
	};
}
