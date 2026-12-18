import "i18next";

export const defaultNamespace = "common";

declare module "i18next" {
	interface CustomTypeOptions {
		defaultNS: typeof defaultNamespace;
		enableSelector: "optimize";
		returnEmptyString: true;
	}
}
