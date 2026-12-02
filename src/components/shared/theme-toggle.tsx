"use client";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { usePortfolioTheme } from "@/components/providers/theme-provider";
import type { UiLabels } from "@/i18n/types";

export function ThemeToggle({ labels }: { labels: UiLabels["theme"] }) {
  const { theme, toggleTheme } = usePortfolioTheme();
  const isDark = theme === "dark";
  const label = isDark ? labels.switchToLight : labels.switchToDark;

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="size-10 rounded-full"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}
