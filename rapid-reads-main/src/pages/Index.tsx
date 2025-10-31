import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Newspaper } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SearchBar } from "@/components/SearchBar";
import { CategoryFilter } from "@/components/CategoryFilter";
import { NewsCard } from "@/components/NewsCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Button } from "@/components/ui/button";
import { fetchNews, NewsArticle } from "@/lib/newsApi";
import { toast } from "sonner";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentSearch, setCurrentSearch] = useState("");
  const [page, setPage] = useState(1);
  const [allArticles, setAllArticles] = useState<NewsArticle[]>([]);
  const [showDemoNotice, setShowDemoNotice] = useState(true);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["news", selectedCategory, currentSearch, page],
    queryFn: () => fetchNews(selectedCategory, currentSearch, page),
    retry: 1,
  });

  useEffect(() => {
    if (data?.articles) {
      if (page === 1) {
        setAllArticles(data.articles);
      } else {
        setAllArticles((prev) => [...prev, ...data.articles]);
      }
    }
  }, [data, page]);

  useEffect(() => {
    setPage(1);
    setAllArticles([]);
  }, [selectedCategory, currentSearch]);

  const handleSearch = () => {
    setCurrentSearch(searchQuery);
    setPage(1);
    setAllArticles([]);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSearchQuery("");
    setCurrentSearch("");
    setPage(1);
    setAllArticles([]);
  };

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
    toast.success("Loading more articles...");
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Demo Notice Banner */}
      {showDemoNotice && (
        <div className="bg-primary text-primary-foreground py-3 px-4">
          <div className="container mx-auto flex items-center justify-between">
            <p className="text-sm font-medium">
              📰 <strong>Demo Mode:</strong> Showing sample news articles. Get your free API key from{" "}
              <a
                href="https://gnews.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold hover:text-accent transition-colors"
              >
                GNews.io
              </a>{" "}
              and add it to <code className="bg-primary-foreground/20 px-2 py-1 rounded">src/lib/newsApi.ts</code> for live news!
            </p>
            <button
              onClick={() => setShowDemoNotice(false)}
              className="text-primary-foreground hover:text-accent ml-4 text-xl font-bold transition-colors"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-xl shadow-lg">
                <Newspaper className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-news-header">News Feed App</h1>
                <p className="text-sm text-news-subtext">Stay updated with the latest news</p>
              </div>
            </div>
            <ThemeToggle />
          </div>

          <div className="flex flex-col items-center gap-4">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={handleSearch}
            />
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <section className="bg-card/50 py-6 border-b border-border">
        <div className="container mx-auto px-4">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {isLoading && page === 1 ? (
          <LoadingSpinner />
        ) : isError ? (
          <ErrorMessage
            message={
              error instanceof Error
                ? error.message
                : "Failed to fetch news. Please check your API key and try again."
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allArticles.map((article, index) => (
                <NewsCard key={`${article.url}-${index}`} article={article} />
              ))}
            </div>

            {allArticles.length > 0 && data && data.articles.length === 10 && (
              <div className="flex justify-center mt-12">
                <Button
                  onClick={handleLoadMore}
                  disabled={isLoading}
                  size="lg"
                  className="px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  {isLoading ? "Loading..." : "Load More Articles"}
                </Button>
              </div>
            )}

            {allArticles.length === 0 && !isLoading && (
              <div className="text-center py-16">
                <p className="text-xl text-news-subtext">
                  No articles found. Try a different search or category.
                </p>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-news-subtext">
            Built by AASHIF2004 | Powered by GNews API |{" "}
            <a
              href="https://github.com/AASHIF2004"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
