[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / BalancedTranslationItem

# Interface: BalancedTranslationItem

Defined in: [models.ts:150](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L150)

Normalized studio or localization entry returned by a `"BALANCER"` provider.

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="displayname"></a> `displayName` | `string` | Human-readable canonical studio name. | [models.ts:154](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L154) |
| <a id="id"></a> `id` | `string` | Stable identifier for the studio or localization group (e.g. `"anilibria"`). | [models.ts:152](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L152) |
| <a id="logopath"></a> `logoPath?` | `string` | Optional relative path to a `.svg` or `.png` asset inside the `.zpk` package (e.g. `"assets/studio.svg"`). | [models.ts:160](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L160) |
| <a id="shortname"></a> `shortName?` | `string` | Optional 1-3 character monogram fallback when no logo asset is provided. | [models.ts:156](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L156) |
| <a id="type"></a> `type?` | [`ProviderTranslationType`](../type-aliases/ProviderTranslationType.md) | Normalized translation category (`"VO"`, `"DUB"`, `"SUB"`, or `"ORIGINAL"`). | [models.ts:158](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L158) |
