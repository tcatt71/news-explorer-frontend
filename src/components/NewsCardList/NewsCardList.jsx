import NewsCard from "../NewsCard/NewsCard";
import "./NewsCardList.css";

function NewsCardList({ searchResults, visibleCardCount }) {
  return (
    <div className="news-card-list search-results__news-card-list">
      {searchResults &&
        searchResults
          .slice(0, visibleCardCount)
          .map((article) => (
            <NewsCard
              title={article.title}
              key={article.url}
              date={article.publishedAt}
              description={article.description}
              source={article.source.name}
              image={article.urlToImage}
            />
          ))}
    </div>
  );
}

export default NewsCardList;
