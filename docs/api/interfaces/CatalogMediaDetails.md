[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / CatalogMediaDetails

# Interface: CatalogMediaDetails

Defined in: [models.ts:301](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L301)

Detailed metadata of a media title displayed on the full details screen.

## Example

```ts
const details: CatalogMediaDetails = {
  mediaRef: { id: "frieren", title: "Frieren" },
  title: "Frieren: Beyond Journey's End",
  originalTitle: "Sousou no Frieren",
  description: "An elf mage embarks on a journey to understand humanity after defeating the Demon King.",
  posterUrl: "https://example.com/posters/frieren.jpg",
  bannerUrl: "https://example.com/banners/frieren.jpg",
  score: 9.14,
  year: 2023,
  episodesCount: 28,
  genres: ["Adventure", "Drama", "Fantasy"],
  studios: ["Madhouse"],
  status: "FINISHED"
};
```

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="bannerurl"></a> `bannerUrl?` | `string` \| `null` | Wide backdrop / hero banner image URL. | [models.ts:330](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L330) |
| <a id="description"></a> `description?` | `string` \| `null` | Full synopsis / plot description. | [models.ts:320](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L320) |
| <a id="episodescount"></a> `episodesCount?` | `number` \| `null` | Total number of episodes. | [models.ts:345](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L345) |
| <a id="genres"></a> `genres?` | `string`[] | List of genres associated with this title. | [models.ts:350](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L350) |
| <a id="mediaref"></a> `mediaRef` | [`MediaRef`](MediaRef.md) | Canonical media reference. | [models.ts:305](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L305) |
| <a id="originaltitle"></a> `originalTitle?` | `string` \| `null` | Original / Romaji title. | [models.ts:315](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L315) |
| <a id="posterurl"></a> `posterUrl?` | `string` \| `null` | High-resolution poster image URL. | [models.ts:325](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L325) |
| <a id="score"></a> `score?` | `number` \| `null` | Community score / rating (e.g. 8.95). | [models.ts:335](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L335) |
| <a id="status"></a> `status?` | `string` \| `null` | Broadcast status: `"AIRING"`, `"FINISHED"`, `"UPCOMING"`, or `"CANCELLED"`. | [models.ts:360](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L360) |
| <a id="studios"></a> `studios?` | `string`[] | Animation studios or production companies. | [models.ts:355](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L355) |
| <a id="title"></a> `title` | `string` | Primary title in user language. | [models.ts:310](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L310) |
| <a id="year"></a> `year?` | `number` \| `null` | Release year. | [models.ts:340](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L340) |
