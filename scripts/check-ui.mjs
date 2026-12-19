import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const dom = new JSDOM('<!doctype html><html><body><div id="test-root"></div></body></html>', { url: "http://localhost:3000/projects", pretendToBeVisual: true });
for (const name of ["window", "document", "HTMLElement", "Element", "Node", "SVGElement", "HTMLInputElement", "HTMLSelectElement", "MouseEvent", "KeyboardEvent", "Event", "sessionStorage"]) globalThis[name] = dom.window[name];
globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window);
globalThis.requestAnimationFrame = dom.window.requestAnimationFrame.bind(dom.window);
globalThis.cancelAnimationFrame = dom.window.cancelAnimationFrame.bind(dom.window);
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
window.matchMedia = () => ({ matches: true, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
globalThis.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };

const React = await import("react");
const { act } = React;
const { createRoot } = await import("react-dom/client");
const { MotionConfig } = await import("motion/react");
const { ProjectsSection } = await import("../src/components/projects-section.tsx");
const { Navbar } = await import("../src/components/navbar.tsx");
const { PathnameContext } = await import("next/dist/shared/lib/hooks-client-context.shared-runtime.js");
const { projects } = await import("../src/config/projects.ts");
const root = createRoot(document.getElementById("test-root"));
const render = async (node) => act(async () => { root.render(node); });
const settle = async () => act(async () => { await new Promise((resolve) => setTimeout(resolve, 550)); });
const cards = () => [...document.querySelectorAll(".repository-card")];
let checks = 0;
const check = (description, callback) => { callback(); checks++; console.log(`PASS ${description}`); };
const input = async (text) => {
  const field = document.getElementById("project-search");
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(field, text);
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await settle();
};
const category = async (text) => {
  await act(async () => {
    const field = document.getElementById("project-category");
    field.value = text;
    field.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await settle();
};

await render(React.createElement(MotionConfig, { reducedMotion: "always" }, React.createElement(ProjectsSection, { projects })));
check("only the four resume projects render with exact links", () => assert.deepEqual(cards().map((card) => card.getAttribute("href")), projects.map((project) => project.html_url)));
check("the portfolio distinguishes linked projects from those awaiting upload", () => {
  assert.equal(document.querySelector(".project-count").textContent, "Showing 4 of 20 projects");
  assert.match(document.querySelector(".deployment-note").textContent, /16 projects are currently under deployment and awaiting upload to GitHub/);
});
await input("privacy");
check("search matches the resume project description and keeps the overall total", () => {
  assert.equal(cards().length, 1);
  assert.match(cards()[0].textContent, /PROCOGNITO/);
  assert.equal(document.querySelector(".project-count").textContent, "Showing 1 of 20 projects");
});
await input("");
await category("AI & ML");
check("category filter returns NIYAMNETRA and Silent Voice", () => assert.deepEqual(cards().map((card) => card.querySelector(".repository-name").textContent), ["NIYAMNETRA", "Silent Voice"]));
await input("bluegrid");
check("search and category combine with an accessible empty state", () => { assert.equal(cards().length, 0); assert.match(document.querySelector(".empty-projects").textContent, /No projects match/); });
await act(async () => document.querySelector(".empty-projects button").click());
await settle();
check("clear filters restores all four projects", () => assert.equal(cards().length, 4));
check("external project links open safely", () => cards().forEach((card) => { assert.equal(card.target, "_blank"); assert.match(card.rel, /noopener/); }));

await render(React.createElement(PathnameContext.Provider, { value: "/projects" }, React.createElement(Navbar)));
check("the active navigation follows the current route", () => { assert.equal(document.querySelector('[aria-current="page"]').textContent, "Projects"); });
check("all menu items use separate page URLs", () => assert.deepEqual([...document.querySelectorAll(".nav-link")].map((link) => link.getAttribute("href")), ["/", "/about", "/projects", "/experience", "/research"]));
await act(async () => document.getElementById("menu-toggle").click());
check("mobile menu opens accessibly", () => assert.equal(document.getElementById("menu-toggle").getAttribute("aria-expanded"), "true"));
await act(async () => document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })));
check("Escape closes the menu and restores toggle focus", () => { assert.equal(document.getElementById("menu-toggle").getAttribute("aria-expanded"), "false"); assert.equal(document.activeElement.id, "menu-toggle"); });
check("resume download points to the supplied PDF", () => { const link = document.querySelector(".resume-link"); assert.equal(link.getAttribute("href"), "/documents/Gowri-Shankar-M-Resume.pdf"); assert.ok(link.hasAttribute("download")); });
await act(async () => root.unmount());
dom.window.close();
console.log(`UI component checks: ${checks} passed. These DOM checks do not replace browser visual or mobile rendering checks.`);
