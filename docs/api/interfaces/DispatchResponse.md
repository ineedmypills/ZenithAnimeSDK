[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / DispatchResponse

# Interface: DispatchResponse

Defined in: [dispatcher.ts:13](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/dispatcher.ts#L13)

Wire response returned across the IPC boundary to the Zenith host runtime.

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="code"></a> `code?` | `string` | Error code returned on failure (e.g. `"PROVIDER_FAILURE"`). | [dispatcher.ts:21](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/dispatcher.ts#L21) |
| <a id="kind"></a> `kind` | `"Success"` \| `"Failed"` | Response status kind: `"Success"` or `"Failed"`. | [dispatcher.ts:15](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/dispatcher.ts#L15) |
| <a id="message"></a> `message?` | `string` | Human-readable error message returned on failure. | [dispatcher.ts:23](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/dispatcher.ts#L23) |
| <a id="type"></a> `type` | `"Success"` \| `"Failed"` | Duplicate status type field for backwards-compatible JSON deserializers. | [dispatcher.ts:17](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/dispatcher.ts#L17) |
| <a id="value"></a> `value?` | `any` | Payload value returned on success. | [dispatcher.ts:19](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/dispatcher.ts#L19) |
