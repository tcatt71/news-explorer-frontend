import NewsCardList from "../NewsCardList/NewsCardList";
import "./SearchResults.css";

function SearchResults({ searchResults }) {
  return (
    <section className="search-results section-padding">
      <h2 className="search-results__title">Search results</h2>
      <NewsCardList searchResults={searchResults} />
      <button className="search-results__show-more-button">Show more</button>
    </section>
  );
}

export default SearchResults;
