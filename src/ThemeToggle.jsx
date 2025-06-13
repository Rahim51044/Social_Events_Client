// import { useState } from "react";

// const ThemeToggle = () => {
//   const [theme, setTheme] = useState("light");

//   const toggleTheme = () => {
//     const newTheme = theme === "light" ? "dark" : "blue";
//     setTheme(newTheme);
//     document.documentElement.setAttribute("data-theme", newTheme);
//   };

//   return (
//     <button onClick={toggleTheme} className="btn btn-outline flex mx-auto">
//       Toggle {theme === "light" ? "Dark" : "Light"} Mode
//     </button>
//   );
// };

// export default ThemeToggle;



import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  return (
    <div className=" flex flex-col items-center justify-center">
      <button onClick={toggleTheme} className="btn btn-outline mb-6">
        Toggle to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
};

export default ThemeToggle;

