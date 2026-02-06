import { describe, it, expect, beforeEach } from "vitest";
import { render } from "@testing-library/react";
import { ThemeProvider } from "../components/ThemeProvider";
import { useThemeStore } from "../stores/themeStore";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
});

describe("ThemeProvider", () => {
  beforeEach(() => {
    localStorageMock.clear();
    document.documentElement.classList.remove("dark");
  });

  it("adds dark class to html element when theme is dark", () => {
    useThemeStore.setState({ theme: "dark" });
    
    render(
      <ThemeProvider>
        <div>Test</div>
      </ThemeProvider>
    );
    
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("removes dark class from html element when theme is light", () => {
    document.documentElement.classList.add("dark");
    useThemeStore.setState({ theme: "light" });
    
    render(
      <ThemeProvider>
        <div>Test</div>
      </ThemeProvider>
    );
    
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("updates dark class when theme changes", () => {
    useThemeStore.setState({ theme: "light" });
    
    const { rerender } = render(
      <ThemeProvider>
        <div>Test</div>
      </ThemeProvider>
    );
    
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    
    // Change theme to dark
    useThemeStore.setState({ theme: "dark" });
    rerender(
      <ThemeProvider>
        <div>Test</div>
      </ThemeProvider>
    );
    
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
});
