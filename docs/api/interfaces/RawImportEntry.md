[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / RawImportEntry

# Interface: RawImportEntry

Defined in: [models.ts:834](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L834)

Raw media entry extracted during watchlist or bookmark file import.

## Example

```ts
const entry: RawImportEntry = {
  title: "Death Note",
  originalTitle: "Desu Nōto",
  releaseYear: 2006,
  watchedEpisodes: 37,
  totalEpisodes: 37,
  targetStatus: "COMPLETED",
  rating: 9
};
```

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="originaltitle"></a> `originalTitle?` | `string` \| `null` | Original Japanese / native title. | [models.ts:843](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L843) |
| <a id="rating"></a> `rating?` | `number` \| `null` | User rating score (1-10). | [models.ts:868](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L868) |
| <a id="releaseyear"></a> `releaseYear?` | `number` \| `null` | Year of release. | [models.ts:848](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L848) |
| <a id="targetstatus"></a> `targetStatus?` | [`UserMediaStatus`](../type-aliases/UserMediaStatus.md) | Watch status to assign in Zenith bookmarks (`"WATCHING"`, `"COMPLETED"`, etc.). | [models.ts:863](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L863) |
| <a id="title"></a> `title` | `string` | Primary title of the media. | [models.ts:838](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L838) |
| <a id="totalepisodes"></a> `totalEpisodes?` | `number` \| `null` | Total episodes in the series. | [models.ts:858](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L858) |
| <a id="watchedepisodes"></a> `watchedEpisodes?` | `number` | Number of episodes the user has watched. | [models.ts:853](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L853) |
