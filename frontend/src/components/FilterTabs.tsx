import React from "react";

interface FilterTabsProps {
  current: string;
  setCurrent: React.Dispatch<React.SetStateAction<string>>;
}

const statuses = ["All", "Open", "In Progress", "Fixed", "Closed"];

const FilterTabs: React.FC<FilterTabsProps> = ({ current, setCurrent }) => {
  return (
    <div className="flex gap-3 mb-6">
      {statuses.map((status) => (
        <button
          key={status}
          onClick={() => setCurrent(status)}
          className={`px-4 py-2 rounded-full ${
            current === status
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {status}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;
