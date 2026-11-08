import NewsCard from "../NewsCard/NewsCard";
import "./NewsCardList.css";

function NewsCardList({ searchResults }) {
  return (
    <div className="news-card-list search-results__news-card-list">
      {searchResults &&
        searchResults.map((article) => (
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
