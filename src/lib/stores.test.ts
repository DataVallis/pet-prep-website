import assert from "node:assert/strict";
import { test } from "node:test";
import { storeForDevice } from "./stores.ts";

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1";
const PIXEL = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15";
const WINDOWS = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";

test("a phone gets its own store", () => {
  assert.equal(storeForDevice(IPHONE, 5), "ios");
  assert.equal(storeForDevice(PIXEL, 5), "android");
});

test("an iPad that reports itself as a Mac gets the App Store, a real Mac both stores", () => {
  assert.equal(storeForDevice(MAC, 5), "ios");
  assert.equal(storeForDevice(MAC, 0), null);
});

test("a computer gets both stores, also with a touch screen", () => {
  assert.equal(storeForDevice(WINDOWS, 0), null);
  assert.equal(storeForDevice(WINDOWS, 10), null);
});
