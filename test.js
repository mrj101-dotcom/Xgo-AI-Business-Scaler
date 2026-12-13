#!/usr/bin/env node
/** Xgo AI Business Scaler v1.0 — jsdom regression tests.
 * Run: node test.js (jsdom: npm install jsdom, or falls back to
 * /tmp/ned-slim-test/node_modules/jsdom). Exits 0 when all checks pass. */
"use strict";
const fs = require("fs");
const path = require("path");
let JSDOM, VirtualConsole;
try { ({ JSDOM, VirtualConsole } = require("jsdom")); }
catch (e) { ({ JSDOM, VirtualConsole } = require("/tmp/ned-slim-test/node_modules/jsdom")); }

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf-8");
let passed = 0, failed = 0; const failures = [];
function assert(c, m) { if (!c) throw new Error(m || "assertion failed"); }
async function check(name, fn) {
  try { const ok = await fn(); if (ok === false) throw new Error("returned false"); passed++; console.log("  PASS " + name); }
  catch (e) { failed++; failures.push(name + " — " + e.message); console.log("  FAIL " + name + " — " + e.message); }
}
const errors = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => { const m = String((e && e.message) || e); if (/scrollTo|scrollIntoView/i.test(m)) return; errors.push(m); });
vc.on("error", (e) => errors.push(String(e)));

const dom = new JSDOM(html, { runScripts: "dangerously", url: "https://localhost/", pretendToBeVisual: true, virtualConsole: vc });
const { window } = dom; const { document } = window;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function click(el) { el.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true })); }
function setVal(el, v) { el.value = v; el.dispatchEvent(new window.Event("input", { bubbles: true })); }
function change(el, v) { el.value = v; el.dispatchEvent(new window.Event("change", { bubbles: true })); }
function tab(id) { click(document.querySelector('[data-tab="' + id + '"]')); }
const EXPECTED_SERVICES = ["3D Space Modelling", "Automated Design Systems", "AI Building Inspection", "Content Repurposing", "Data Visualisation", "Indie Game Development"];

(async () => {
  await sleep(50);

  await check("page loads: title v1.0, 8 tabs, no JS errors", () => {
    assert(document.title.includes("v1.0"), "title: " + document.title);
    assert(document.querySelectorAll("nav.tabs button").length === 8, "tabs: " + document.querySelectorAll("nav.tabs button").length);
    assert(errors.length === 0, "JS errors: " + errors.join(" | "));
  });
  await check("no external resources, no fetch/XHR/WebSocket, no images", () => {
    assert(!document.querySelector("img"), "img present");
    assert(!/https?:\/\//.test(html.replace(/https:\/\/localhost\//g, "")), "http(s) URL present");
    assert(!/<script[^>]+src=/.test(html), "external script");
    assert(!/<link[^>]+href=/.test(html), "external link");
    assert(!/\bfetch\s*\(|XMLHttpRequest|WebSocket/.test(html), "network call present");
  });
  await check("honest limits: no income promise, no $10k/$50k claim", () => {
    const t = document.body.textContent;
    assert(t.includes("No income promises"), "no-income-promises note missing");
    assert(!/\$10,?000.*\$50,?000|\$50,?000\/month/.test(t), "income claim present");
    assert(t.includes("Planning tool only"), "planning-tool note missing");
  });
  await check("dashboard shows 6 services and demo income total $1,050", () => {
    assert(document.getElementById("statServices").textContent === "6", "services: " + document.getElementById("statServices").textContent);
    assert(document.getElementById("statClients").textContent === "2", "clients: " + document.getElementById("statClients").textContent);
    assert(document.getElementById("incomeTotal").textContent.includes("1,050"), "income total: " + document.getElementById("incomeTotal").textContent);
    assert(document.getElementById("pipeline").textContent.includes("In progress"), "pipeline: " + document.getElementById("pipeline").textContent);
  });
  await check("services tab lists all 6 picked services", () => {
    tab("services");
    const names = Array.from(document.querySelectorAll("#serviceList h3")).map((el) => el.textContent);
    assert(JSON.stringify(names) === JSON.stringify(EXPECTED_SERVICES), JSON.stringify(names));
  });
  await check("tabs switch panels: clients panel activates", () => {
    tab("clients");
    assert(document.getElementById("panel-clients").classList.contains("active"), "clients panel not active");
    assert(!document.getElementById("panel-dash").classList.contains("active"), "dash still active");
    tab("dash");
  });
  await check("add client increases client count and appears in list", () => {
    tab("clients");
    const before = Number(document.getElementById("statClients").textContent);
    setVal(document.getElementById("cName"), "Test Cafe");
    setVal(document.getElementById("cType"), "Restaurant");
    click(document.getElementById("addClient"));
    assert(Number(document.getElementById("statClients").textContent) === before + 1, "count did not increase");
    assert(document.getElementById("clientList").textContent.includes("Test Cafe"), "client not listed");
  });
  await check("add client with empty name is rejected", () => {
    setVal(document.getElementById("cName"), "");
    click(document.getElementById("addClient"));
    assert(document.getElementById("clientMsg").textContent.includes("Enter a client name"), "msg: " + document.getElementById("clientMsg").textContent);
  });
  await check("add project as Lead, then move forward to Quoted", () => {
    tab("projects");
    setVal(document.getElementById("pTitle"), "Test project — cafe dashboard");
    click(document.getElementById("addProject"));
    assert(document.getElementById("projectList").textContent.includes("Test project"), "project not listed");
    const btns = Array.from(document.querySelectorAll("[data-advance]"));
    click(btns[btns.length - 1]);
    assert(document.getElementById("projectList").textContent.includes("Quoted"), "status did not advance");
  });
  await check("project filter 'Paid' hides non-paid projects", () => {
    change(document.getElementById("pFilter"), "Paid");
    assert(!document.getElementById("projectList").textContent.includes("Test project"), "filter did not hide");
    change(document.getElementById("pFilter"), "");
    assert(document.getElementById("projectList").textContent.includes("Test project"), "filter reset failed");
  });
  await check("workflow: 6 steps for 3D modelling, ticking one shows 17%", () => {
    tab("workflows");
    change(document.getElementById("wService"), "3d");
    const boxes = document.querySelectorAll("#wSteps input[type=checkbox]");
    assert(boxes.length === 6, "steps: " + boxes.length);
    boxes[0].checked = true; boxes[0].dispatchEvent(new window.Event("change", { bubbles: true }));
    assert(document.getElementById("wProgress").textContent.includes("1 of 6"), "progress: " + document.getElementById("wProgress").textContent);
    assert(document.getElementById("wProgress").textContent.includes("17%"), "pct: " + document.getElementById("wProgress").textContent);
  });
  await check("workflow reset clears all ticks", () => {
    click(document.getElementById("wReset"));
    assert(document.getElementById("wProgress").textContent.includes("0 of 6"), "reset failed: " + document.getElementById("wProgress").textContent);
  });
  await check("templates: 5 templates, Quote preview fills textarea", () => {
    tab("templates");
    assert(document.querySelectorAll("[data-tpl]").length === 5, "templates: " + document.querySelectorAll("[data-tpl]").length);
    click(document.querySelector('[data-tpl="0"]'));
    assert(document.getElementById("tplPreview").value.includes("Here is your quote"), "preview: " + document.getElementById("tplPreview").value.slice(0, 60));
  });
  await check("income: add $100 entry, total becomes $1,150", () => {
    tab("income");
    setVal(document.getElementById("iDesc"), "Test payment");
    setVal(document.getElementById("iAmount"), "100");
    click(document.getElementById("addIncome"));
    assert(document.getElementById("incomeTotal").textContent.includes("1,150"), "total: " + document.getElementById("incomeTotal").textContent);
  });
  await check("income: empty description rejected", () => {
    setVal(document.getElementById("iDesc"), "");
    setVal(document.getElementById("iAmount"), "50");
    click(document.getElementById("addIncome"));
    assert(document.getElementById("incomeMsg").textContent.includes("Enter a description"), "msg: " + document.getElementById("incomeMsg").textContent);
  });
  await check("goals: save $5,000 target, dashboard goal shows $1,150 of $5,000", () => {
    tab("goals");
    setVal(document.getElementById("gIncome"), "5000");
    setVal(document.getElementById("gProjects"), "6");
    click(document.getElementById("saveGoals"));
    assert(document.getElementById("goalSummary").textContent.includes("5,000"), "summary: " + document.getElementById("goalSummary").textContent);
    assert(document.getElementById("goalPct").textContent.includes("23%"), "pct: " + document.getElementById("goalPct").textContent);
  });
  await check("no JS errors after all interactions", () => {
    assert(errors.length === 0, "JS errors: " + errors.join(" | "));
  });

  console.log("\n" + passed + " passed, " + failed + " failed");
  if (failed) { console.log("Failures:\n" + failures.join("\n")); process.exit(1); }
})();
