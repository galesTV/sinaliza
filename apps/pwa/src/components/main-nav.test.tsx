import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  pathname: "/trilhas",
}));

vi.mock("next/navigation", () => ({
  usePathname: () => mocks.pathname,
}));

import { BottomNav, DesktopNav } from "./main-nav";

describe("DesktopNav responsive labels", () => {
  it("renders Explore when available and keeps labels accessible while visually compact below lg", () => {
    const html = renderToStaticMarkup(<DesktopNav showExplore />);

    expect(html).toContain("Explorar");
    expect(html).toContain("hidden lg:inline");
    expect(html).toContain("sr-only lg:hidden");
    expect(html).toContain("px-3");
    expect(html).toContain("xl:px-4");
  });

  it("marks Explore active on descendant cultural detail routes", () => {
    mocks.pathname = "/explorar/biblioteca/literatura-em-libras";
    const html = renderToStaticMarkup(<DesktopNav showExplore />);
    const exploreLink = html.match(/<a[^>]+aria-current="page"[^>]*>.*?Explorar.*?<\/a>/);

    expect(exploreLink).not.toBeNull();
  });

  it("omits Explore when the launch gate is closed", () => {
    mocks.pathname = "/explorar/biblioteca/literatura-em-libras";
    const html = renderToStaticMarkup(<DesktopNav showExplore={false} />);

    expect(html).not.toContain("Explorar");
    expect(html).not.toContain('aria-current="page"');
  });
});

describe("BottomNav explore availability", () => {
  it("renders and marks Explore active on descendant cultural detail routes", () => {
    mocks.pathname = "/explorar/biblioteca/contacao-de-historias";
    const html = renderToStaticMarkup(<BottomNav showExplore />);
    const exploreLink = html.match(/<a[^>]+aria-current="page"[^>]*>.*?Explorar.*?<\/a>/);

    expect(exploreLink).not.toBeNull();
  });

  it("omits Explore when the launch gate is closed", () => {
    mocks.pathname = "/explorar/biblioteca/contacao-de-historias";
    const html = renderToStaticMarkup(<BottomNav showExplore={false} />);

    expect(html).not.toContain("Explorar");
  });
});
