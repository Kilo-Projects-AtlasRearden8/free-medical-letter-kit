import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());

function read(relative) {
  return fs.readFileSync(path.join(ROOT, relative), "utf8");
}

const TEMPLATES = [
  "templates/medical-records-request.html",
  "templates/bill-dispute.html",
  "templates/insurance-appeal.html",
  "templates/appointment-accommodation.html",
];

function countBlanks(html) {
  const matches = html.match(/class="blank/g);
  return matches ? matches.length : 0;
}

test("all four template files exist", () => {
  for (const file of TEMPLATES) {
    assert.ok(fs.existsSync(path.join(ROOT, file)), `${file} exists`);
  }
});

test("index.html exists and links to every template", () => {
  const index = read("index.html");
  for (const file of TEMPLATES) {
    assert.ok(index.includes(file), `index.html links to ${file}`);
  }
});

test("print.css exists", () => {
  assert.ok(fs.existsSync(path.join(ROOT, "css/print.css")));
});

test("each template is valid HTML with required sections", () => {
  for (const file of TEMPLATES) {
    const html = read(file);
    assert.ok(html.includes("<!DOCTYPE html>"), `${file} has DOCTYPE`);
    assert.ok(html.includes("<html"), `${file} has html element`);
    assert.ok(html.includes('<link rel="stylesheet" href="../css/print.css">'), `${file} imports print.css`);
    assert.ok(html.includes("class=\"banner\""), `${file} has header banner`);
    assert.ok(html.includes('class="blank'), `${file} has fill-in blanks`);
    assert.ok(html.includes("class=\"signature\""), `${file} has signature line`);
    assert.ok(html.includes("class=\"disclaimer\""), `${file} has education disclaimer`);
    assert.ok(html.includes("Education only"), `${file} states education only`);
    assert.ok(html.includes("Asdale Dynamics, LLC"), `${file} credits Asdale Dynamics, LLC`);
    assert.ok(html.includes("<span class=\"field-label\">RE:</span>"), `${file} has RE: line`);
  }
});

test("each template has enough fill-in blanks to be useful", () => {
  for (const file of TEMPLATES) {
    const html = read(file);
    const blanks = countBlanks(html);
    assert.ok(blanks >= 8, `${file} has ${blanks} blanks, expected at least 8`);
  }
});

test("each template includes step-by-step filing instructions", () => {
  for (const file of TEMPLATES) {
    const html = read(file);
    assert.ok(/class="print-note"/.test(html), `${file} has filing instructions`);
  }
});

test("no template contains placeholder dollar amounts", () => {
  for (const file of TEMPLATES) {
    const html = read(file);
    assert.ok(!html.includes('$0.00'), `${file} should not contain $0.00 placeholder`);
  }
});

test("README exists with Usage section and copy-paste commands", () => {
  const readme = read("README.md");
  assert.ok(/^## Usage/m.test(readme), "README has Usage section");
  assert.ok(/```/s.test(readme), "README contains code blocks");
  assert.ok(/open /s.test(readme) || /xdg-open /s.test(readme) || /start /s.test(readme), "README has copy-paste open commands");
});

test("README credits Asdale Dynamics, LLC", () => {
  const readme = read("README.md");
  assert.ok(readme.includes("Asdale Dynamics, LLC"), "README credits Asdale Dynamics, LLC");
});

test("LICENSE exists with exact copyright line", () => {
  const license = read("LICENSE");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE has exact copyright line"
  );
  assert.ok(license.includes("MIT"), "LICENSE is MIT");
});
