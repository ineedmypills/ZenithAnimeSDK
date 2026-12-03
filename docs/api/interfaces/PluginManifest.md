[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / PluginManifest

# Interface: PluginManifest

Defined in: [models.ts:1012](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1012)

Zenith Provider Manifest (`manifest.json`) metadata specification.

Every `.zpk` package must contain a root `manifest.json` conforming to this schema.

## Example

```json
{
  "id": "anime_sample",
  "name": "Sample Anime Provider",
  "version": "1.0.0",
  "sdkVersion": "0.1.0",
  "packageFormat": "zpk",
  "moduleApiVersion": "1.0.0",
  "entrypoint": "index.js",
  "author": "Zenith Author",
  "description": "Fast anime catalog and stream provider",
  "capabilities": ["CATALOG", "MEDIA_SOURCE"],
  "hosts": ["api.example.com", "*.cdn.example.com"]
}
```

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="author"></a> `author?` | `string` | Name or handle of the author/maintainer. | [models.ts:1056](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1056) |
| <a id="badges"></a> `badges?` | [`ProviderBadge`](../type-aliases/ProviderBadge.md)[] | Visual badges rendered in the Provider Store. | [models.ts:1112](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1112) |
| <a id="capabilities"></a> `capabilities` | [`ProviderCapability`](../type-aliases/ProviderCapability.md)[] | List of capabilities implemented by this provider plugin. | [models.ts:1071](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1071) |
| <a id="changelog"></a> `changelog?` | `Record`\<`string`, `string`\> | Versioned changelog mapping semantic version to release notes. | [models.ts:1132](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1132) |
| <a id="cons"></a> `cons?` | `string`[] | Known limitations/cons shown in the Provider Store details card. | [models.ts:1102](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1102) |
| <a id="contenttypes"></a> `contentTypes?` | [`ContentType`](../type-aliases/ContentType.md)[] | Primary content types served by this provider. | [models.ts:1117](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1117) |
| <a id="description"></a> `description?` | `string` | Short description of provider content and features. | [models.ts:1051](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1051) |
| <a id="entry"></a> `entry?` | [`PluginArtifactEntry`](PluginArtifactEntry.md) | Optional platform entrypoint mappings. | [models.ts:1082](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1082) |
| <a id="entryclass"></a> `entryClass?` | `string` | Legacy class entrypoint name. | [models.ts:1087](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1087) |
| <a id="entrypoint"></a> `entrypoint?` | `string` | Relative filename of the bundled JavaScript entrypoint inside the archive (defaults to `"index.js"`). | [models.ts:1046](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1046) |
| <a id="highlights"></a> `highlights?` | `string`[] | Structured killer features / highlights ("Фишки"). | [models.ts:1107](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1107) |
| <a id="homepage"></a> `homepage?` | `string` | URL to source repository or documentation website. | [models.ts:1061](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1061) |
| <a id="hosts"></a> `hosts?` | `string`[] | Host allowlist for network requests. Zenith Host Broker blocks requests to domains not matching this list. Supports wildcards (e.g. `"*.example.com"`). | [models.ts:1077](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1077) |
| <a id="i18n"></a> `i18n?` | `Record`\<`string`, [`ProviderLocaleBundle`](ProviderLocaleBundle.md)\> | Bundled localized metadata dictionaries keyed by language code. | [models.ts:1137](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1137) |
| <a id="icon"></a> `icon?` | `string` | Filename of the square 512x512 PNG icon inside the archive (e.g. `"icon.png"`). | [models.ts:1066](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1066) |
| <a id="id"></a> `id` | `string` | Unique alphanumeric identifier (1-128 chars, may include `.` `_` `-`). | [models.ts:1016](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1016) |
| <a id="isnsfw"></a> `isNsfw?` | `boolean` | Indicates if the provider serves adult / NSFW content. | [models.ts:1127](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1127) |
| <a id="localizeddescriptions"></a> `localizedDescriptions?` | `Record`\<`string`, `string`\> | Map of ISO language codes to localized descriptions. | [models.ts:1162](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1162) |
| <a id="localizednames"></a> `localizedNames?` | `Record`\<`string`, `string`\> | Map of ISO language codes to localized provider names (e.g. `{"ru": "Название", "en": "Name"}`). | [models.ts:1157](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1157) |
| <a id="mirrors"></a> `mirrors?` | `object`[] | Predefined mirror servers. | [models.ts:1152](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1152) |
| <a id="moduleapiversion"></a> `moduleApiVersion?` | `string` | Runtime module API version (e.g. `"1.0.0"`). | [models.ts:1041](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1041) |
| <a id="name"></a> `name` | `string` | Human-readable display name. | [models.ts:1021](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1021) |
| <a id="packageformat"></a> `packageFormat?` | `string` | Package envelope format identifier: `"zpk"`. | [models.ts:1036](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1036) |
| <a id="pros"></a> `pros?` | `string`[] | Highlighted advantages/pros shown in the Provider Store details card. | [models.ts:1097](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1097) |
| <a id="ratelimit"></a> `rateLimit?` | [`ProviderRateLimitSpec`](ProviderRateLimitSpec.md) | Manifest rate limit specification enforced by host broker. | [models.ts:1142](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1142) |
| <a id="sdkversion"></a> `sdkVersion?` | `string` | Zenith SDK version the provider was built against (e.g. `"0.1.0"`). | [models.ts:1031](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1031) |
| <a id="settings"></a> `settings?` | `string` | Relative filename of the declarative `settings.json` file inside the archive. | [models.ts:1092](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1092) |
| <a id="settingsschema"></a> `settingsSchema?` | [`SettingItemSpec`](SettingItemSpec.md)[] | Inlined settings schema array. | [models.ts:1147](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1147) |
| <a id="supportedmodes"></a> `supportedModes?` | `string`[] | Supported operational modes (e.g. `["API", "SCRAPING"]`). | [models.ts:1167](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1167) |
| <a id="targetlanguages"></a> `targetLanguages?` | `string`[] | Target audio or subtitle languages (e.g. `["ru", "ja", "en"]`). | [models.ts:1122](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1122) |
| <a id="version"></a> `version` | `string` | Semantic version string (e.g. `"1.0.0"`). | [models.ts:1026](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L1026) |
