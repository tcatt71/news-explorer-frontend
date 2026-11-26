import NewsCardList from "../NewsCardList/NewsCardList";
import "./SavedNewsArticles.css";

function SavedNewsArticles({ savedArticles, isLoggedIn }) {
  return (
    <section className="saved-news-articles section-padding">
      <NewsCardList
        savedArticles={savedArticles}
        visibleCardCount={savedArticles.length}
        isLoggedIn={isLoggedIn}
      />
    </section>
  );
}

export default SavedNewsArticles;
