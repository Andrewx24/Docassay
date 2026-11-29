import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const html = readFileSync(new URL("../out/index.html", import.meta.url), "utf8");

test("homepage explains docassay", () => {
  assert.match(html, /pytest for document ingestion/);
  assert.match(html, /never parses documents itself/);
  assert.match(html, /pip install docassay/);
  assert.match(html, /npm install docassay/);
  assert.match(html, /Pre-alpha/);
  assert.match(html, /Nothing is published to PyPI or npm yet/);
  assert.match(html, /file adapter/);
  assert.match(html, /https:\/\/andrewx24\.github\.io\/Docassay\//);
  assert.match(html, /https:\/\/andrewx24\.github\.io\/Docassay\/guides\/quickstart/);
  assert.match(html, /https:\/\/github\.com\/Andrewx24\/Docassay/);
  assert.match(html, /golden-scorecard\.png/);
  assert.match(html, /Label, run, check, verify/);
  for (const name of ["Tables", "Text", "Reading order", "Fields", "Chunks"]) {
    assert.match(html, new RegExp(name));
  }
});
