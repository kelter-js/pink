import { act } from "react";
import { vi } from "vitest";

type Viewport = "mobile" | "tablet" | "desktop";

const WIDTHS: Record<Viewport, number> = {
  mobile: 375,
  tablet: 900,
  desktop: 1280,
};

let currentWidth = WIDTHS.desktop;

const getMatches = (query: string) => {
  const minWidth = /min-width:\s*(\d+)px/.exec(query);
  const maxWidth = /max-width:\s*(\d+)px/.exec(query);

  return (
    (!minWidth || currentWidth >= Number(minWidth[1])) &&
    (!maxWidth || currentWidth <= Number(maxWidth[1]))
  );
};

const createMediaQueryList = (query: string): MediaQueryList => {
  return {
    get matches() {
      return getMatches(query);
    },
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(() => false),
  } as MediaQueryList;
};

export const installMatchMediaMock = () => {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn(createMediaQueryList),
  });
  Object.defineProperty(window, "innerWidth", {
    configurable: true,
    writable: true,
    value: currentWidth,
  });
};

export const setViewport = (viewport: Viewport) => {
  currentWidth = WIDTHS[viewport];

  Object.defineProperty(window, "innerWidth", {
    configurable: true,
    writable: true,
    value: currentWidth,
  });
  vi.mocked(window.matchMedia).mockImplementation(createMediaQueryList);

  act(() => {
    window.dispatchEvent(new Event("resize"));
  });
};
