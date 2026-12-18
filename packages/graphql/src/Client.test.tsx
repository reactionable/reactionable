import { act, renderHook } from "@testing-library/react";
import type { PropsWithChildren } from "react";

import { GraphqlProvider } from "./Client";
import { useMutation } from "./query/useMutation";

function Wrapper({ children }: PropsWithChildren) {
	return (
		<GraphqlProvider
			uri="https://example.test/graphql"
			getAuthorization={() => "Bearer token"}
			setContext={(operation, context) => ({
				headers: { ...context.headers, "x-operation": operation.operationName },
			})}
		>
			{children}
		</GraphqlProvider>
	);
}

describe("GraphqlProvider", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("sends authenticated multipart mutations and unwraps the response", async () => {
		const fetch = vi
			.fn<typeof globalThis.fetch>()
			.mockResolvedValue(Response.json({ data: { upload: "done" } }));
		vi.stubGlobal("fetch", fetch);
		const update = vi.fn();
		const { result } = renderHook(
			() =>
				useMutation<string, { file: File }>(
					"mutation Upload($file: Upload!) { upload(file: $file) }",
					{ update },
				),
			{ wrapper: Wrapper },
		);
		const file = new File(["content"], "example.txt");
		await act(async () => {
			const response = await result.current.mutate({ variables: { file } });
			expect(response.data).toBe("done");
		});

		const [, request] = fetch.mock.calls[0];
		const headers = new Headers(request?.headers);
		expect(headers.get("authorization")).toBe("Bearer token");
		expect(headers.get("x-operation")).toBe("Upload");
		expect(request?.credentials).toBe("include");
		expect(request?.body).toBeInstanceOf(FormData);
		expect(update.mock.calls[0][1].data).toBe("done");
		expect(result.current.data).toBe("done");
	});
});
