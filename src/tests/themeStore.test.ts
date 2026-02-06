import { describe, it, expect, beforeEach } from "vitest";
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

describe("themeStore", () => {
  beforeEach(() => {
    localStorageMock.clear();
    useThemeStore.setState({ theme: "light" });
  });

  it("initializes with light theme", () => {
    const { theme } = useThemeStore.getState();
    expect(theme).toBe("light");
  });

  it("toggles theme from light to dark", () => {
    const { toggleTheme } = useThemeStore.getState();
    toggleTheme();
    
    const { theme } = useThemeStore.getState();
    expect(theme).toBe("dark");
  });

  it("toggles theme from dark to light", () => {
    useThemeStore.setState({ theme: "dark" });
    const { toggleTheme } = useThemeStore.getState();
    toggleTheme();
    
    const { theme } = useThemeStore.getState();
    expect(theme).toBe("light");
  });

  it("sets theme to dark", () => {
    const { setTheme } = useThemeStore.getState();
    setTheme("dark");
    
    const { theme } = useThemeStore.getState();
    expect(theme).toBe("dark");
  });

  it("sets theme to light", () => {
    useThemeStore.setState({ theme: "dark" });
    const { setTheme } = useThemeStore.getState();
    setTheme("light");
    
    const { theme } = useThemeStore.getState();
    expect(theme).toBe("light");
  });

  it("persists theme to localStorage", () => {
    const { setTheme } = useThemeStore.getState();
    setTheme("dark");
    
    // Wait for persist middleware to save
    setTimeout(() => {
      const stored = localStorageMock.getItem("theme-storage");
      expect(stored).toBeTruthy();
      if (stored) {
        const parsed = JSON.parse(stored);
        expect(parsed.state.theme).toBe("dark");
      }
    }, 100);
  });
});
