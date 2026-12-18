import i18n, {
	type i18n as I18nType,
	type InitOptions,
	type Resource,
} from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import { defaultNamespace } from "./i18next";
import enCommon from "./locales/en/common.json";
import enIdentity from "./locales/en/identity.json";
import frCommon from "./locales/fr/common.json";
import frIdentity from "./locales/fr/identity.json";

const builtInResources = {
	en: {
		common: enCommon,
		identity: enIdentity,
	},
	fr: {
		common: frCommon,
		identity: frIdentity,
	},
} satisfies Resource;

declare module "i18next" {
	interface ResourceNamespaceMap {
		common: typeof builtInResources.en.common;
		identity: typeof builtInResources.en.identity;
	}
}

const defaultOptions = {
	debug: false,
	enableSelector: "optimize" as const,
	interpolation: {
		escapeValue: false,
	},
	defaultNS: defaultNamespace,
	returnNull: false,
	returnEmptyString: true,
};

export { keyFromSelector } from "i18next";
export { useTranslation } from "react-i18next";

type ResourceTree = Record<string, unknown>;

function isResourceTree(value: unknown): value is ResourceTree {
	return !!value && typeof value === "object" && !Array.isArray(value);
}

function mergeResources(
	target: ResourceTree,
	source: ResourceTree,
): ResourceTree {
	const mergedResources: ResourceTree = { ...target };

	for (const [key, value] of Object.entries(source)) {
		const targetValue = mergedResources[key];
		if (isResourceTree(targetValue) && isResourceTree(value)) {
			mergedResources[key] = mergeResources(targetValue, value);
			continue;
		}

		mergedResources[key] = value;
	}

	return mergedResources;
}

export async function initializeI18n(
	options: InitOptions = {},
): Promise<I18nType> {
	const { resources: userResources, ...initOptions } = options;
	const resources = mergeResources(
		builtInResources,
		userResources ?? {},
	) as Resource;

	const resourcesLanguages = Object.keys(resources);
	const supportedLngs = new Set(
		[initOptions.lng, initOptions.fallbackLng, ...resourcesLanguages]
			.flat()
			.filter(
				(language): language is string =>
					typeof language === "string" && language.length > 0,
			),
	);

	await i18n
		.use(LanguageDetector)
		.use(initReactI18next)
		.init({
			...defaultOptions,
			fallbackLng: resourcesLanguages[0] ?? undefined,
			resources,
			supportedLngs: [...supportedLngs],
			...initOptions,
		});
	return i18n;
}
