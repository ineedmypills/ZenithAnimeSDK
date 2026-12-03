[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / ProviderEpisode

# Interface: ProviderEpisode

Defined in: [models.ts:422](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L422)

Individual episode descriptor within a video or audio source.

## Example

```ts
const episode: ProviderEpisode = {
  number: 1,
  url: "https://example.com/watch/frieren-ep1",
  quality: { "1080p": "https://cdn.example.com/1080.m3u8" },
  providerId: "my_provider"
};
```

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="airdate"></a> `airDate?` | `string` \| `null` | Air date string (e.g. "2023-10-06"). | [models.ts:466](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L466) |
| <a id="description"></a> `description?` | `string` \| `null` | Synopsis or summary of this specific episode. | [models.ts:456](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L456) |
| <a id="displaynumber"></a> `displayNumber?` | `string` \| `null` | Display string for episode (e.g. "OVA 1", "12.5", "SP"). | [models.ts:446](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L446) |
| <a id="name"></a> `name?` | `string` \| `null` | Title of this specific episode. | [models.ts:451](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L451) |
| <a id="number"></a> `number` | `number` | Episode sequence number (1-indexed; may be fractional for specials like 1.5). | [models.ts:426](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L426) |
| <a id="providerid"></a> `providerId?` | `string` \| `null` | Optional provider identifier that originated this episode. | [models.ts:441](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L441) |
| <a id="quality"></a> `quality?` | `Record`\<`string`, `string`\> \| `null` | Optional mapping of pre-resolved quality strings to stream URLs. | [models.ts:436](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L436) |
| <a id="thumbnailurl"></a> `thumbnailUrl?` | `string` \| `null` | Thumbnail or preview frame image URL for this episode. | [models.ts:461](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L461) |
| <a id="url"></a> `url` | `string` | Provider-specific URL, stream reference, or payload needed to resolve playback. | [models.ts:431](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L431) |
