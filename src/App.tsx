import { useEffect, useState } from "react";
import { TasksScreen } from "./screens/Tasks/TasksScreen";
import { ThemeToggle } from "./components/ThemeToggle/ThemeToggle";

export type Theme = "dark" | "light";

function App() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  return (
    <>
      <TasksScreen />
      <ThemeToggle
        theme={theme}
        onToggle={() =>
          setTheme((prev) => (prev === "dark" ? "light" : "dark"))
        }
      />
    </>
  );
}

export default App;
