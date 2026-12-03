[**@zenith/sdk**](../index.md)

***

[@zenith/sdk](../index.md) / ProviderMediaStream

# Interface: ProviderMediaStream

Defined in: [models.ts:530](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L530)

Direct video stream playable by Zenith's internal MPV media player engine.

## Example

```ts
const stream: ProviderMediaStream = {
  url: "https://cdn.example.com/video/master.m3u8",
  quality: "1080p",
  isHls: true,
  headers: {
    "Referer": "https://embed.example.com/",
    "User-Agent": "Mozilla/5.0"
  }
};
```

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="audiocodec"></a> `audioCodec?` | `string` \| `null` | Audio codec string (e.g. "aac", "opus", "flac"). | [models.ts:564](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L564) |
| <a id="format"></a> `format?` | `string` \| `null` | Container format descriptor (e.g. "hls", "mp4", "dash"). | [models.ts:554](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L554) |
| <a id="headers"></a> `headers?` | `Record`\<`string`, `string`\> | Custom HTTP headers passed directly to MPV (e.g. `Referer`, `Cookie`, `User-Agent`). | [models.ts:544](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L544) |
| <a id="ishls"></a> `isHls?` | `boolean` | `true` if the stream is an HLS (HTTP Live Streaming) adaptive playlist. | [models.ts:549](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L549) |
| <a id="quality"></a> `quality?` | `string` \| `null` | Human-readable resolution or quality label (e.g. `"1080p"`, `"720p"`, `"4K"`, `"Auto"`). | [models.ts:539](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L539) |
| <a id="subtitles"></a> `subtitles?` | [`ProviderSubtitle`](ProviderSubtitle.md)[] | Embedded or sidecar subtitle tracks associated with this stream. | [models.ts:569](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L569) |
| <a id="url"></a> `url` | `string` | Direct media URL (e.g. HLS `.m3u8`, MP4, or DASH manifest). | [models.ts:534](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L534) |
| <a id="videocodec"></a> `videoCodec?` | `string` \| `null` | Video codec string (e.g. "hevc", "avc1", "av1", "vp9"). | [models.ts:559](https://github.com/ineedmypills/ZenithAnimeSDK/blob/main/sdk-ts/src/models.ts#L559) |
