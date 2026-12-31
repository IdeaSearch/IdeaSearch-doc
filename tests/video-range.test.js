import { afterEach, expect, test } from "bun:test";
import { GET } from "../src/app/api/proxy/video/route";

const fetchOriginal = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = fetchOriginal;
});

for (const [range, status, contentRange, body] of [
  ["bytes=-3", 206, "bytes 7-9/10", "hij"],
  ["bytes=-12", 206, "bytes 0-9/10", "abcdefghij"],
  ["bytes=5-22", 206, "bytes 5-9/10", "fghij"],
  ["bytes=2-5", 206, "bytes 2-5/10", "cdef"],
  ["bytes=4-", 206, "bytes 4-9/10", "efghij"],
  ["bytes=20-30", 416, "bytes */10", ""],
  ["bytes=5-3", 416, "bytes */10", ""],
  ["bytes=-0", 416, "bytes */10", ""],
  ["bytes=1-2,4-5", 200, null, "abcdefghij"],
  ["invalid", 200, null, "abcdefghij"],
]) {
  test(range, async () => {
    globalThis.fetch = async () => new Response("abcdefghij");
    const request = new Request("https://example.org/api/proxy/video?url=https://img.wjsphy.top/a.mp4", {
      headers: { range },
    });
    const response = await GET(request);
    expect(response.status).toBe(status);
    expect(response.headers.get("Content-Range")).toBe(contentRange);
    expect(response.headers.get("Content-Length")).toBe(String(body.length));
    expect(await response.text()).toBe(body);
  });
}
