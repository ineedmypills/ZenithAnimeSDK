[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / KeyValueStorage

# Interface: KeyValueStorage

Defined in: [broker.ts:271](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/broker.ts#L271)

Isolated persistent key-value store for session cookies, CSRF tokens, and sync markers.

## Methods

### clear()

> **clear**(): `Promise`\<`void`\>

Defined in: [broker.ts:275](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/broker.ts#L275)

#### Returns

`Promise`\<`void`\>

***

### delete()

> **delete**(`key`): `Promise`\<`void`\>

Defined in: [broker.ts:274](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/broker.ts#L274)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `key` | `string` |

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`key`): `Promise`\<`string` \| `null`\>

Defined in: [broker.ts:272](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/broker.ts#L272)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `key` | `string` |

#### Returns

`Promise`\<`string` \| `null`\>

***

### set()

> **set**(`key`, `value`): `Promise`\<`void`\>

Defined in: [broker.ts:273](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/broker.ts#L273)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `key` | `string` |
| `value` | `string` |

#### Returns

`Promise`\<`void`\>
