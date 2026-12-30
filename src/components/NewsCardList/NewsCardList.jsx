import NewsCard from "../NewsCard/NewsCard";
import "./NewsCardList.css";

function NewsCardList({
  searchResults,
  visibleCardCount,
  isLoggedIn,
  savedArticles,
}) {
  const articles = savedArticles ?? searchResults;

  return (
    <div className="news-card-list search-results__news-card-list">
      {articles &&
        articles
          .slice(0, visibleCardCount)
          .map((article) => (
            <NewsCard
              title={article.title}
              key={article.url}
              date={article.publishedAt}
              description={article.description}
              source={article.source.name}
              image={article.urlToImage}
              url={article.url}
              isLoggedIn={isLoggedIn}
            />
          ))}
    </div>
  );
}

export default NewsCardList;
