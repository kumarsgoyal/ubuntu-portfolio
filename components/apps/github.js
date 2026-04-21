import React from "react";

export default function Github() {
  return (
    <div className="h-full w-full flex items-center justify-center bg-ub-cool-grey">
      <a
        href="https://github.com/kumarsgoyal"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white text-lg underline"
      >
        Open GitHub Profile
      </a>
    </div>
  );
}

// Function to render component
export const displayGithub = () => {
  return <Github />;
};
