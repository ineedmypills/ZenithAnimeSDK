[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / CatalogSection

# Interface: CatalogSection

Defined in: [models.ts:397](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L397)

Curated section / carousel rendered on the Zenith home screen.

## Example

```ts
const section: CatalogSection = {
  title: "Popular This Season",
  items: [item1, item2, item3]
};
```

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="items"></a> `items` | [`CatalogMediaItem`](CatalogMediaItem.md)[] | Media items displayed horizontally in this carousel. | [models.ts:406](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L406) |
| <a id="title"></a> `title` | `string` | Localized title of the section header (e.g. "Trending Now"). | [models.ts:401](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L401) |
