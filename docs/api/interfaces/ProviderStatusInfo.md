[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / ProviderStatusInfo

# Interface: ProviderStatusInfo

Defined in: [models.ts:738](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L738)

Diagnostic status and latency probe info for a provider.

Rendered in Zenith provider settings and status badges.

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="details"></a> `details?` | `Record`\<`string`, `string`\> | Key-value diagnostic details (e.g. active mirror URL, cache hits). | [models.ts:747](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L747) |
| <a id="isoperational"></a> `isOperational?` | `boolean` | Whether the provider is considered healthy and ready to handle queries. | [models.ts:757](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L757) |
| <a id="latencyms"></a> `latencyMs?` | `number` \| `null` | Round-trip network ping latency in milliseconds. | [models.ts:752](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L752) |
| <a id="message"></a> `message?` | `string` | Human-readable diagnostic status message. | [models.ts:762](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L762) |
| <a id="status"></a> `status?` | `string` | Operational status string (e.g. `"OK"`, `"WARNING"`, `"ERROR"`). | [models.ts:742](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L742) |
