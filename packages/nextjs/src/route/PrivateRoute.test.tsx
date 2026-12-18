import { i18nTestInstance } from "@reactionable/core";
import { render } from "@testing-library/react";
import Router from "next/router";

import { TestWrapper } from "../testing/TestWrapper";
import { PrivateRoute } from "./PrivateRoute";

describe("PrivateRoute", () => {
	beforeAll(i18nTestInstance);
	beforeEach(() => {
		vi.spyOn(Router, "push").mockResolvedValue(true);
	});
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("should render without crashing", () => {
		const result = render(
			<TestWrapper>
				<PrivateRoute />
			</TestWrapper>,
		);
		expect(result).toBeTruthy();
	});
});
