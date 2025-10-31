import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NewsArticle {
  title: string;
  description: string;
  url: string;
  image: string;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
}

interface NewsCardProps {
  article: NewsArticle;
}

export function NewsCard({ article }: NewsCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-card border-border rounded-2xl">
      <div className="relative h-52 overflow-hidden">
        <img
          src={article.image || "/placeholder.svg"}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/placeholder.svg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-medium">
            {article.source.name}
          </Badge>
          <div className="flex items-center gap-1 text-xs text-news-subtext">
            <Calendar className="h-3 w-3" />
            <span>{formatDate(article.publishedAt)}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-news-header line-clamp-2 leading-tight group-hover:text-primary transition-colors duration-300">
          {article.title}
        </h3>

        <p className="text-sm text-news-subtext line-clamp-3 leading-relaxed">
          {article.description}
        </p>

        <Button
          asChild
          variant="ghost"
          className="w-full group/btn hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-xl"
        >
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            Read Full Article
            <ExternalLink className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </a>
        </Button>
      </div>
    </Card>
  );
}
