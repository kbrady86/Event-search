import "./App.css";
import { mockEvents } from "./mocks/events";
import { EventSearch } from "./components/EventSearch";
import { ThemeToggle } from "./components/ThemeToggle";

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-black dark:text-white mb-2">
              Event Search
            </h1>
            <p className="text-black dark:text-gray-300">
              Search through our collection of upcoming events
            </p>
          </div>
          <ThemeToggle />
        </div>

        <EventSearch events={mockEvents} />
      </div>
    </div>
  );
}

export default App;
