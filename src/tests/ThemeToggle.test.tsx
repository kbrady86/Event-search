import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeToggle } from "../components/ThemeToggle";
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

describe("ThemeToggle", () => {
  beforeEach(() => {
    // Reset the store and localStorage before each test
    localStorageMock.clear();
    useThemeStore.setState({ theme: "light" });
    document.documentElement.classList.remove("dark");
  });

  it("renders the theme toggle button", () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("button", { name: /switch to/i });
    expect(button).toBeInTheDocument();
  });

  it("displays 'Dark' button text when theme is light", () => {
    useThemeStore.setState({ theme: "light" });
    render(<ThemeToggle />);
    expect(screen.getByText("🌙 Dark")).toBeInTheDocument();
  });

  it("displays 'Light' button text when theme is dark", () => {
    useThemeStore.setState({ theme: "dark" });
    render(<ThemeToggle />);
    expect(screen.getByText("☀️ Light")).toBeInTheDocument();
  });

  it("toggles theme from light to dark when clicked", async () => {
    const user = userEvent.setup();
    useThemeStore.setState({ theme: "light" });
    
    render(<ThemeToggle />);
    const button = screen.getByRole("button");
    
    await user.click(button);
    
    const { theme } = useThemeStore.getState();
    expect(theme).toBe("dark");
  });

  it("toggles theme from dark to light when clicked", async () => {
    const user = userEvent.setup();
    useThemeStore.setState({ theme: "dark" });
    
    render(<ThemeToggle />);
    const button = screen.getByRole("button");
    
    await user.click(button);
    
    const { theme } = useThemeStore.getState();
    expect(theme).toBe("light");
  });
});
