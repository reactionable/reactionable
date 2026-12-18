import { i18nTestInstance } from "@reactionable/core";
import { composeStories } from "@storybook/react-vite";
import { fireEvent, render } from "@testing-library/react";

import { Confirmation } from "./Confirmation";
import * as stories from "./Confirmation.stories";

const { UseConfirmation, BasicConfirmationAction } = composeStories(stories);

describe("Confirmation", () => {
	beforeAll(i18nTestInstance);

	describe("UseConfirmation", () => {
		it("should render without crashing", () => {
			const result = render(<UseConfirmation />);

			expect(result).toBeTruthy();
		});
	});

	describe("BasicConfirmationAction", () => {
		it("should render without crashing", () => {
			const result = render(<BasicConfirmationAction />);

			expect(result).toBeTruthy();
		});
	});

	it("allows dragging by the title before confirming", () => {
		const callback = vi.fn();
		const { getByRole } = render(
			<Confirmation title="Move me" callback={callback} />,
		);
		const dialog = getByRole("dialog");
		fireEvent.mouseDown(getByRole("heading", { name: "Move me" }), {
			clientX: 10,
			clientY: 10,
		});
		fireEvent.mouseMove(document, { clientX: 40, clientY: 30 });
		fireEvent.mouseUp(document);
		expect(dialog).toHaveStyle({ transform: "translate(30px,20px)" });

		fireEvent.click(getByRole("button", { name: "OK" }));
		expect(callback).toHaveBeenCalledWith(true);
	});

	it("should cancel", () => {
		const callback = vi.fn();
		const { getByRole } = render(
			<Confirmation title="test" callback={callback} />,
		);

		fireEvent.click(getByRole("button", { name: "Cancel" }));
		expect(callback).toHaveBeenCalledWith(false);
	});
});
