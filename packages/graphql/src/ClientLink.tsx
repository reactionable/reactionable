import { ApolloLink } from "@apollo/client/link";
import { SetContextLink } from "@apollo/client/link/context";
import UploadHttpLink from "apollo-upload-client/UploadHttpLink.mjs";

export type IGraphqlClientAuthorizationGetter = () => string;
export type IGraphqlClientLinkContextSetter = (
	operation: SetContextLink.SetContextOperation,
	context: Readonly<ApolloLink.OperationContext>,
) => ReturnType<SetContextLink.ContextSetter>;
export type IGraphqlClientUri = string;

export type IGraphqlClientLinkProps = {
	uri: IGraphqlClientUri;
	link?: ApolloLink;
	getAuthorization?: IGraphqlClientAuthorizationGetter;
	setContext?: IGraphqlClientLinkContextSetter;
};

export function getGraphqlClientLink({
	uri,
	getAuthorization,
	setContext,
	link,
}: IGraphqlClientLinkProps) {
	const links: ApolloLink[] = [
		new SetContextLink((prevContext, operation) => {
			if (getAuthorization) {
				prevContext = {
					...prevContext,
					headers: {
						...prevContext.headers,
						Authorization: getAuthorization(),
					},
				};
			}

			return setContext ? setContext(operation, prevContext) : prevContext;
		}),
		new UploadHttpLink({
			uri,
			credentials: "include",
		}),
	];
	if (link) {
		links.unshift(link);
	}

	return ApolloLink.from(links);
}
