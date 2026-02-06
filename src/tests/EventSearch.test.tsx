import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EventSearch } from "../components/EventSearch";
import { Event } from "../types/event";

describe("EventSearch", () => {
  const mockEvents: Event[] = [
    {
      id: 1,
      name: "Test Event 1",
      date: "2024-06-15",
      location: "Test Location 1",
    },
    {
      id: 2,
      name: "Test Event 2",
      date: "2024-07-20",
      location: "Test Location 2",
    },
  ];

  it("renders the search input", () => {
    render(<EventSearch events={mockEvents} />);
    const searchInput = screen.getByPlaceholderText(
      /search events by name, location, or date/i
    );
    expect(searchInput).toBeInTheDocument();
  });

  it("displays all events when no search query is provided", () => {
    render(<EventSearch events={mockEvents} />);
    expect(screen.getByText("Test Event 1")).toBeInTheDocument();
    expect(screen.getByText("Test Event 2")).toBeInTheDocument();
  });

  it("filters events when user types part of the name", async () => {
    const user = userEvent.setup();
    render(<EventSearch events={mockEvents} />);
    
    const searchInput = screen.getByPlaceholderText(
      /search events by name, location, or date/i
    );
    
    await user.type(searchInput, "Test");
    
    // Both events should be displayed since they both contain "Test" in their names
    expect(screen.getByText("Test Event 1")).toBeInTheDocument();
    expect(screen.getByText("Test Event 2")).toBeInTheDocument();
  });
});
