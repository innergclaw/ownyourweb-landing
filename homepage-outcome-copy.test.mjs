import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// The former homepage moved to studio.html on 2026-12-12; the Box is now index.html.
const html = await readFile(new URL("./studio.html", import.meta.url), "utf8");
const home = await readFile(new URL("./index.html", import.meta.url), "utf8");

test("OWNYOURWEB studio page leads with customer actions", () => {
  assert.match(html, /Make It Easier for Customers to Act/);
  assert.match(html, /Build around the customer action that matters\./);
  assert.match(html, /Where are customers getting stuck\?/);
  assert.match(html, /href="ecosystem\.css"/);
  for (const action of ["Find You", "Understand The Offer", "Contact You", "Book Or Buy", "Stay Updated"]) {
    assert.match(html, new RegExp(action));
  }
});

test("OWNYOURWEB studio page preserves the live intake and ecosystem paths", () => {
  assert.match(html, /id="leadForm"/);
  assert.match(html, /https:\/\/ownyourweb\.marketing/);
  assert.match(html, /https:\/\/shopnasgfx\.com\//);
  assert.match(html, /account\//);
});

test("The OWNYOURWEB BOX is the home page and links to the studio", () => {
  assert.match(home, /<title>OWNYOURWEB BOX<\/title>/);
  assert.match(home, /Your website, in a box\./);
  assert.match(home, /href="box\/showcase\/"/);
  assert.match(home, /href="studio\.html"/);
  assert.match(home, /href="account\/"/);
});
