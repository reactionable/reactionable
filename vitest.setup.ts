import "@testing-library/jest-dom/vitest";
import { format } from "node:util";

const originalConsoleError = globalThis.console.error;

globalThis.console.error = (...args: unknown[]) => {
	originalConsoleError(...args);
	const errorMessage = args.length ? format(args.shift(), ...args) : "";
	throw new Error(errorMessage);
};
