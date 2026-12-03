[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / ImportPreviewResult

# Interface: ImportPreviewResult

Defined in: [models.ts:889](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L889)

Preview summary displayed to the user prior to committing a bookmark file import.

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="format"></a> `format` | `string` | Detected file format (e.g. `"csv"`, `"json"`, `"xml"`). | [models.ts:893](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L893) |
| <a id="rows"></a> `rows` | `string`[] | Sample text lines or titles extracted from the file for user confirmation. | [models.ts:898](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L898) |
| <a id="totaldetectedcount"></a> `totalDetectedCount?` | `number` | Total number of valid bookmark entries detected in the source. | [models.ts:903](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L903) |
