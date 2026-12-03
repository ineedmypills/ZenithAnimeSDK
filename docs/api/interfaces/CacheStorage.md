[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / CacheStorage

# Interface: CacheStorage

Defined in: [broker.ts:281](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/broker.ts#L281)

Isolated TTL-bounded cache preventing redundant scraper requests.

## Methods

### clear()

> **clear**(): `Promise`\<`void`\>

Defined in: [broker.ts:285](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/broker.ts#L285)

#### Returns

`Promise`\<`void`\>

***

### delete()

> **delete**(`key`): `Promise`\<`void`\>

Defined in: [broker.ts:284](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/broker.ts#L284)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `key` | `string` |

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`key`): `Promise`\<`string` \| `null`\>

Defined in: [broker.ts:282](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/broker.ts#L282)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `key` | `string` |

#### Returns

`Promise`\<`string` \| `null`\>

***

### set()

> **set**(`key`, `value`, `ttlMs?`): `Promise`\<`void`\>

Defined in: [broker.ts:283](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/broker.ts#L283)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `key` | `string` |
| `value` | `string` |
| `ttlMs?` | `number` |

#### Returns

`Promise`\<`void`\>
