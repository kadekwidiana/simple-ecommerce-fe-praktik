import React from "react";

export default function Button({ className, children, ...props }) {
  return (
    <button
      type="button"
      className={`text-white flex cursor-pointer items-center gap-1 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg px-3 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
