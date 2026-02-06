interface HighlightTextProps {
  text: string;
  searchQuery: string;
}

export const HighlightText = ({ text, searchQuery }: HighlightTextProps) => {
  if (!searchQuery.trim()) {
    return <>{text}</>;
  }

  const query = searchQuery.trim();
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escapedQuery})`, "gi");
  
  // Split the text while preserving the delimiters (matches)
  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, index) => {
        // Check if this part matches the query (case-insensitive)
        if (part.toLowerCase() === query.toLowerCase()) {
          return (
            <mark key={index} className="bg-yellow-200 dark:bg-yellow-600 text-gray-900 dark:text-white">
              {part}
            </mark>
          );
        }
        // Return the part as-is - React will preserve spaces in text nodes
        return part;
      })}
    </span>
  );
};
