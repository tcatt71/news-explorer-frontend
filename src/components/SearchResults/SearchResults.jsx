import { useState } from "react";
import NewsCardList from "../NewsCardList/NewsCardList";
import Preloader from "../Preloader/Preloader";
import NothingFound from "../NothingFound/NothingFound";
import "./SearchResults.css";

function SearchResults({ searchResults, isLoading }) {
  const [visibleCardCount, setVisibleCardCount] = useState(3);

  const hasMoreArticles = visibleCardCount < searchResults.length;
  const noArticlesFound = searchResults.length < 1;

  const handleShowMore = () => setVisibleCardCount((prev) => prev + 3);

  return (
    <section className="search-results section-padding">
      {isLoading ? (
        <Preloader />
      ) : noArticlesFound ? (
        <NothingFound />
      ) : (
        <>
          <h2 className="search-results__title">Search results</h2>
          <NewsCardList
            searchResults={searchResults}
            visibleCardCount={visibleCardCount}
          />
          {hasMoreArticles && (
            <button
              className="search-results__show-more-button"
              onClick={handleShowMore}
            >
              Show more
            </button>
          )}
        </>
      )}
    </section>
  );
}

export default SearchResults;
