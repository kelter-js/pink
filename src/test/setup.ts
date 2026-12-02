import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

import { installMatchMediaMock, setViewport } from "./viewport";

installMatchMediaMock();

Element.prototype.scrollIntoView = vi.fn();

afterEach(() => {
  cleanup();
  setViewport("desktop");
});
