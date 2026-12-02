declare module 'astro:content' {
	interface RenderResult {
		Content: import('astro/runtime/server/index.js').AstroComponentFactory;
		headings: import('astro').MarkdownHeading[];
		remarkPluginFrontmatter: Record<string, any>;
	}
	interface Render {
		'.md': Promise<RenderResult>;
	}

	export interface RenderedContent {
		html: string;
		metadata?: {
			imagePaths: Array<string>;
			[key: string]: unknown;
		};
	}
}

declare module 'astro:content' {
	type Flatten<T> = T extends { [K: string]: infer U } ? U : never;

	export type CollectionKey = keyof AnyEntryMap;
	export type CollectionEntry<C extends CollectionKey> = Flatten<AnyEntryMap[C]>;

	export type ContentCollectionKey = keyof ContentEntryMap;
	export type DataCollectionKey = keyof DataEntryMap;

	type AllValuesOf<T> = T extends any ? T[keyof T] : never;
	type ValidContentEntrySlug<C extends keyof ContentEntryMap> = AllValuesOf<
		ContentEntryMap[C]
	>['slug'];

	/** @deprecated Use `getEntry` instead. */
	export function getEntryBySlug<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		// Note that this has to accept a regular string too, for SSR
		entrySlug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;

	/** @deprecated Use `getEntry` instead. */
	export function getDataEntryById<C extends keyof DataEntryMap, E extends keyof DataEntryMap[C]>(
		collection: C,
		entryId: E,
	): Promise<CollectionEntry<C>>;

	export function getCollection<C extends keyof AnyEntryMap, E extends CollectionEntry<C>>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => entry is E,
	): Promise<E[]>;
	export function getCollection<C extends keyof AnyEntryMap>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => unknown,
	): Promise<CollectionEntry<C>[]>;

	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(entry: {
		collection: C;
		slug: E;
	}): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(entry: {
		collection: C;
		id: E;
	}): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		slug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(
		collection: C,
		id: E,
	): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;

	/** Resolve an array of entry references from the same collection */
	export function getEntries<C extends keyof ContentEntryMap>(
		entries: {
			collection: C;
			slug: ValidContentEntrySlug<C>;
		}[],
	): Promise<CollectionEntry<C>[]>;
	export function getEntries<C extends keyof DataEntryMap>(
		entries: {
			collection: C;
			id: keyof DataEntryMap[C];
		}[],
	): Promise<CollectionEntry<C>[]>;

	export function render<C extends keyof AnyEntryMap>(
		entry: AnyEntryMap[C][string],
	): Promise<RenderResult>;

	export function reference<C extends keyof AnyEntryMap>(
		collection: C,
	): import('astro/zod').ZodEffects<
		import('astro/zod').ZodString,
		C extends keyof ContentEntryMap
			? {
					collection: C;
					slug: ValidContentEntrySlug<C>;
				}
			: {
					collection: C;
					id: keyof DataEntryMap[C];
				}
	>;
	// Allow generic `string` to avoid excessive type errors in the config
	// if `dev` is not running to update as you edit.
	// Invalid collection names will be caught at build time.
	export function reference<C extends string>(
		collection: C,
	): import('astro/zod').ZodEffects<import('astro/zod').ZodString, never>;

	type ReturnTypeOrOriginal<T> = T extends (...args: any[]) => infer R ? R : T;
	type InferEntrySchema<C extends keyof AnyEntryMap> = import('astro/zod').infer<
		ReturnTypeOrOriginal<Required<ContentConfig['collections'][C]>['schema']>
	>;

	type ContentEntryMap = {
		
	};

	type DataEntryMap = {
		"news": Record<string, {
  id: string;
  collection: "news";
  data: InferEntrySchema<"news">;
}>;
"papers": {
"2016-hair-fiber-shape-and-pigmentation": {
	id: "2016-hair-fiber-shape-and-pigmentation";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
"2018-african-diversity-skin-pigmentation-genetics": {
	id: "2018-african-diversity-skin-pigmentation-genetics";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
"2018-anthropology-of-human-scalp-hair": {
	id: "2018-anthropology-of-human-scalp-hair";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
"2019-aapa-statement-on-race-and-racism": {
	id: "2019-aapa-statement-on-race-and-racism";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
"2019-shades-of-complexity": {
	id: "2019-shades-of-complexity";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
"2021-constraints-of-racialization": {
	id: "2021-constraints-of-racialization";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
"2021-high-throughput-hair-phenotyping": {
	id: "2021-high-throughput-hair-phenotyping";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
"2023-scalp-hair-thermoregulatory-adaptation": {
	id: "2023-scalp-hair-thermoregulatory-adaptation";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
"2024-a-most-peculiar-parasol": {
	id: "2024-a-most-peculiar-parasol";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
"2024-multi-scale-human-genetic-variation": {
	id: "2024-multi-scale-human-genetic-variation";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
"2026-forensic-dna-database-datasets": {
	id: "2026-forensic-dna-database-datasets";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
"2026-optical-limits-skin-reflectance": {
	id: "2026-optical-limits-skin-reflectance";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
"2026-pigmentation-and-hair-morphology-review": {
	id: "2026-pigmentation-and-hair-morphology-review";
  collection: "papers";
  data: InferEntrySchema<"papers">
};
};
"people": {
"abhiraj-ezhil": {
	id: "abhiraj-ezhil";
  collection: "people";
  data: InferEntrySchema<"people">
};
"aiswarya-saravanan": {
	id: "aiswarya-saravanan";
  collection: "people";
  data: InferEntrySchema<"people">
};
"alice-maldonado-verdugo": {
	id: "alice-maldonado-verdugo";
  collection: "people";
  data: InferEntrySchema<"people">
};
"ava-rapp": {
	id: "ava-rapp";
  collection: "people";
  data: InferEntrySchema<"people">
};
"blair-jenkins": {
	id: "blair-jenkins";
  collection: "people";
  data: InferEntrySchema<"people">
};
"brittany-mollette": {
	id: "brittany-mollette";
  collection: "people";
  data: InferEntrySchema<"people">
};
"daniel-promislow": {
	id: "daniel-promislow";
  collection: "people";
  data: InferEntrySchema<"people">
};
"elena-ruiz": {
	id: "elena-ruiz";
  collection: "people";
  data: InferEntrySchema<"people">
};
"jenna-wilson": {
	id: "jenna-wilson";
  collection: "people";
  data: InferEntrySchema<"people">
};
"jian-kang": {
	id: "jian-kang";
  collection: "people";
  data: InferEntrySchema<"people">
};
"jocelyne-ramirez-badillo": {
	id: "jocelyne-ramirez-badillo";
  collection: "people";
  data: InferEntrySchema<"people">
};
"junhui-he": {
	id: "junhui-he";
  collection: "people";
  data: InferEntrySchema<"people">
};
"laine-ostheimer": {
	id: "laine-ostheimer";
  collection: "people";
  data: InferEntrySchema<"people">
};
"lily-heald": {
	id: "lily-heald";
  collection: "people";
  data: InferEntrySchema<"people">
};
"michael-li": {
	id: "michael-li";
  collection: "people";
  data: InferEntrySchema<"people">
};
"morgan-morris": {
	id: "morgan-morris";
  collection: "people";
  data: InferEntrySchema<"people">
};
"nicholas-lusardi": {
	id: "nicholas-lusardi";
  collection: "people";
  data: InferEntrySchema<"people">
};
"nicole-adams": {
	id: "nicole-adams";
  collection: "people";
  data: InferEntrySchema<"people">
};
"paloma-contreras": {
	id: "paloma-contreras";
  collection: "people";
  data: InferEntrySchema<"people">
};
"sam-muller": {
	id: "sam-muller";
  collection: "people";
  data: InferEntrySchema<"people">
};
"sanaa-devgan": {
	id: "sanaa-devgan";
  collection: "people";
  data: InferEntrySchema<"people">
};
"sarita-greer": {
	id: "sarita-greer";
  collection: "people";
  data: InferEntrySchema<"people">
};
"stella-booydegraaff": {
	id: "stella-booydegraaff";
  collection: "people";
  data: InferEntrySchema<"people">
};
"taylor-spencer": {
	id: "taylor-spencer";
  collection: "people";
  data: InferEntrySchema<"people">
};
"tina-lasisi": {
	id: "tina-lasisi";
  collection: "people";
  data: InferEntrySchema<"people">
};
"virum-ranka": {
	id: "virum-ranka";
  collection: "people";
  data: InferEntrySchema<"people">
};
"yemko-pryor": {
	id: "yemko-pryor";
  collection: "people";
  data: InferEntrySchema<"people">
};
};
"posters": {
"2017-thermoregulatory-properties-of-hair": {
	id: "2017-thermoregulatory-properties-of-hair";
  collection: "posters";
  data: InferEntrySchema<"posters">
};
"2018-hair-color-chemistry": {
	id: "2018-hair-color-chemistry";
  collection: "posters";
  data: InferEntrySchema<"posters">
};
"2018-skin-reflectance-western-cape": {
	id: "2018-skin-reflectance-western-cape";
  collection: "posters";
  data: InferEntrySchema<"posters">
};
"2019-facial-diversity-gwas": {
	id: "2019-facial-diversity-gwas";
  collection: "posters";
  data: InferEntrySchema<"posters">
};
"2022-continental-groupings": {
	id: "2022-continental-groupings";
  collection: "posters";
  data: InferEntrySchema<"posters">
};
"2025-belizean-bats-asm": {
	id: "2025-belizean-bats-asm";
  collection: "posters";
  data: InferEntrySchema<"posters">
};
"2025-belizean-bats-batid": {
	id: "2025-belizean-bats-batid";
  collection: "posters";
  data: InferEntrySchema<"posters">
};
"2025-coping-with-water-insecurity": {
	id: "2025-coping-with-water-insecurity";
  collection: "posters";
  data: InferEntrySchema<"posters">
};
"2026-bayesian-spatiotemporal-transcriptomics": {
	id: "2026-bayesian-spatiotemporal-transcriptomics";
  collection: "posters";
  data: InferEntrySchema<"posters">
};
"2026-genetic-constraint-melanogenesis": {
	id: "2026-genetic-constraint-melanogenesis";
  collection: "posters";
  data: InferEntrySchema<"posters">
};
};
"projects": {
"ai-tools-for-data-analysis": {
	id: "ai-tools-for-data-analysis";
  collection: "projects";
  data: InferEntrySchema<"projects">
};
"dog-hair-atlas": {
	id: "dog-hair-atlas";
  collection: "projects";
  data: InferEntrySchema<"projects">
};
"pigmentation-gene-constraint": {
	id: "pigmentation-gene-constraint";
  collection: "projects";
  data: InferEntrySchema<"projects">
};
"primate-skin-and-hair": {
	id: "primate-skin-and-hair";
  collection: "projects";
  data: InferEntrySchema<"projects">
};
};
"topics": {
"ai-data-analysis": {
	id: "ai-data-analysis";
  collection: "topics";
  data: InferEntrySchema<"topics">
};
"comparative": {
	id: "comparative";
  collection: "topics";
  data: InferEntrySchema<"topics">
};
"forensic-dna": {
	id: "forensic-dna";
  collection: "topics";
  data: InferEntrySchema<"topics">
};
"hair-and-heat": {
	id: "hair-and-heat";
  collection: "topics";
  data: InferEntrySchema<"topics">
};
"hair-biomarkers": {
	id: "hair-biomarkers";
  collection: "topics";
  data: InferEntrySchema<"topics">
};
"hair-morphology": {
	id: "hair-morphology";
  collection: "topics";
  data: InferEntrySchema<"topics">
};
"pigmentation-genetics": {
	id: "pigmentation-genetics";
  collection: "topics";
  data: InferEntrySchema<"topics">
};
"race-and-variation": {
	id: "race-and-variation";
  collection: "topics";
  data: InferEntrySchema<"topics">
};
"skin-color": {
	id: "skin-color";
  collection: "topics";
  data: InferEntrySchema<"topics">
};
"vitamin-d": {
	id: "vitamin-d";
  collection: "topics";
  data: InferEntrySchema<"topics">
};
};

	};

	type AnyEntryMap = ContentEntryMap & DataEntryMap;

	export type ContentConfig = typeof import("../../src/content/config.js");
}
