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

test("all four template files exist", () => {
  for (const file of TEMPLATES) {
    assert.ok(fs.existsSync(path.join(ROOT, file)), `${file} exists`);
  }
});

test("index.html exists and links to every template", () => {
  const index = read("index.html");
  for (const file of TEMPLATES) {
    const name = path.basename(file, ".html");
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
  }
});

test("each template includes step-by-step filing instructions", () => {
  for (const file of TEMPLATES) {
    const html = read(file);
    assert.ok(/class="print-note"/.test(html), `${file} has filing instructions`);
  }
});

test("README exists with Usage section and copy-paste commands", () => {
  const readme = read("README.md");
  assert.ok(/^## Usage/m.test(readme), "README has Usage section");
  assert.ok(/```/s.test(readme), "README contains code blocks");
});

test("LICENSE exists with exact copyright line", () => {
  const license = read("LICENSE");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE has exact copyright line"
  );
  assert.ok(license.includes("MIT"), "LICENSE is MIT");
});
