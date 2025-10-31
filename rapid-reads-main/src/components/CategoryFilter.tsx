import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const categories = [
  { id: "general", label: "General", icon: "📰" },
  { id: "technology", label: "Technology", icon: "💻" },
  { id: "business", label: "Business", icon: "💼" },
  { id: "sports", label: "Sports", icon: "⚽" },
  { id: "health", label: "Health", icon: "🏥" },
  { id: "entertainment", label: "Entertainment", icon: "🎬" },
  { id: "science", label: "Science", icon: "🔬" },
];

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? "default" : "outline"}
          onClick={() => onCategoryChange(category.id)}
          className={`rounded-full px-6 py-2 font-medium transition-all duration-300 ${
            selectedCategory === category.id
              ? "bg-primary text-primary-foreground shadow-lg scale-105"
              : "hover:bg-news-hover hover:scale-105"
          }`}
        >
          <span className="mr-2">{category.icon}</span>
          {category.label}
        </Button>
      ))}
    </div>
  );
}
