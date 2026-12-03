[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / ProviderVideoSource

# Interface: ProviderVideoSource

Defined in: [models.ts:487](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L487)

Video release or translation source containing a list of episodes.

Represents an audio track, dubbing studio, or release group (e.g. "AniLibria", "Crunchyroll", "Subtitles").

## Example

```ts
const source: ProviderVideoSource = {
  name: "AniLibria (Dub)",
  translationName: "AniLibria",
  translationType: "DUB",
  episodes: [
    { number: 1, url: "https://example.com/ep1" },
    { number: 2, url: "https://example.com/ep2" }
  ]
};
```

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="episodes"></a> `episodes` | [`ProviderEpisode`](ProviderEpisode.md)[] | List of available episodes in this source. | [models.ts:506](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L506) |
| <a id="name"></a> `name` | `string` | Display name of the source (e.g. "AniLibria", "Subtitles - Official"). | [models.ts:491](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L491) |
| <a id="qualities"></a> `qualities?` | `Record`\<`string`, `string`\> \| `null` | Optional dictionary of available quality levels. | [models.ts:511](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L511) |
| <a id="translationname"></a> `translationName?` | `string` | Specific dubbing team or studio name. | [models.ts:496](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L496) |
| <a id="translationtype"></a> `translationType?` | [`ProviderTranslationType`](../type-aliases/ProviderTranslationType.md) | Type of translation (`"DUB"`, `"VO"`, or `"SUB"`). | [models.ts:501](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L501) |
