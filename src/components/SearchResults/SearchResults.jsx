import { useState } from "react";

import NewsCardList from "../NewsCardList/NewsCardList";
import Preloader from "../Preloader/Preloader";
import NothingFound from "../NothingFound/NothingFound";

import "./SearchResults.css";

function SearchResults({ searchResults, searchStatus, isLoggedIn }) {
  const [visibleCardCount, setVisibleCardCount] = useState(3);

  const hasMoreArticles = visibleCardCount < searchResults?.length;
  const handleShowMore = () => setVisibleCardCount((prev) => prev + 3);

  return (
    <section className="search-results section-padding">
      {searchStatus === "loading" ? (
        <Preloader />
      ) : searchStatus === "empty" ? (
        <NothingFound />
      ) : searchStatus === "error" ? (
        <p className="search-results__error-text">
          Sorry, something went wrong during the request. Please try again
          later.
        </p>
      ) : searchStatus === "success" ? (
        <>
          <h2 className="search-results__title">Search results</h2>
          <NewsCardList
            searchResults={searchResults}
            visibleCardCount={visibleCardCount}
            isLoggedIn={isLoggedIn}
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
      ) : null}
    </section>
  );
}

export default SearchResults;
