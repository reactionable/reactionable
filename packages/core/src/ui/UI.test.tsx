import { render } from "@testing-library/react";

import { i18nTestInstance } from "../testing/I18n";
import { UIContextProvider, useUIContext, useUIProviderProps } from "./UI";

function LoadingIndicator() {
	const { useLoader } = useUIContext();
	const { loader } = useLoader({ loading: true });
	return loader;
}

describe("UI", () => {
	beforeAll(i18nTestInstance);
	it("should render without crashing", async () => {
		const result = render(
			<UIContextProvider {...useUIProviderProps()}>test</UIContextProvider>,
		);
		expect(result).toBeTruthy();
	});

	it("should use UI hook", async () => {
		const result = render(
			<UIContextProvider {...useUIProviderProps()}>
				<LoadingIndicator />
			</UIContextProvider>,
		);

		expect(result).toBeTruthy();
	});
});
