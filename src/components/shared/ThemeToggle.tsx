import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <button type="button" onClick={toggleTheme}>
      {resolvedTheme === "dark" ? <Sun /> : <Moon />}
    </button>
  );
}
