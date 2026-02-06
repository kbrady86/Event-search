import { useState, useMemo, useEffect } from "react";
import { Event } from "../../types/event";
import { formatDate } from "../../helpers/date";
import { HighlightText } from "../HighlightText";
import { SearchIcon, CalendarIcon, LocationIcon, EmptyStateIcon } from "../../icons";
import { Pagination } from "../Pagination";

const ITEMS_PER_PAGE = 5;

interface EventSearchProps {
  events: Event[];
}

export const EventSearch = ({ events }: EventSearchProps) => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredEvents = useMemo(() => {
    let filtered = events;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = events.filter((event) => {
        return (
          event.name.toLowerCase().includes(query) ||
          event.location.toLowerCase().includes(query) ||
          event.date.includes(query)
        );
      });
    }

    return [...filtered].sort((a, b) => {
      return a.date.localeCompare(b.date);
    });
  }, [events, searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedEvents = filteredEvents.slice(startIndex, endIndex);
  const showPagination = filteredEvents.length > ITEMS_PER_PAGE;

  return (
    <>
      <div className="mb-8">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search events by name, location, or date..."
            className="w-full px-4 py-3 pl-10 text-lg border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 shadow-sm"
          />
          <SearchIcon className="absolute left-3 top-4.5 h-5 w-5 text-gray-400" />
        </div>
        {searchQuery && (
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Found {filteredEvents.length} event
            {filteredEvents.length !== 1 ? "s" : ""}
          </p>
        )}
      </div>

      <div className="grid gap-4">
        {filteredEvents.length > 0 ? (
          <>
            {paginatedEvents.map((event) => (
              <div
                key={event.id}
                className="bg-gray-50 dark:bg-gray-800 rounded-md p-6 border border-gray-300 dark:border-gray-700"
              >
                <div className="mb-3">
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                    <HighlightText text={event.name} searchQuery={searchQuery} />
                  </h2>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    {formatDate(event.date)}
                  </div>
                  <div className="flex items-center">
                    <LocationIcon className="h-4 w-4 mr-2" />
                    <HighlightText text={event.location} searchQuery={searchQuery} />
                  </div>
                </div>
              </div>
            ))}
            {showPagination && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        ) : (
          <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-md border border-gray-300 dark:border-gray-700">
            <EmptyStateIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-lg font-medium text-gray-900 dark:text-white">
              No events found!
            </p>
          </div>
        )}
      </div>
    </>
  );
};
