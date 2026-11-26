import ToolTip from "../ToolTip/ToolTip";
import BookmarkIcon from "../../images/bookmark.svg?react";
import "./NewsCard.css";

function NewsCard({ title, date, description, source, image, isLoggedIn }) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleButtonClick = (e) => {
    e.preventDefault();
  };

  return (
    <a href="/">
      <article className="news-card">
        <div className="news-card__action-container">
          {!isLoggedIn && <ToolTip>Sign in to save articles</ToolTip>}
          <button
            className="news-card__bookmark-button"
            type="button"
            onClick={handleButtonClick}
          >
            <BookmarkIcon className="news-card__bookmark-icon" />
          </button>
        </div>
        <img src={image} alt={title} className="news-card__image" />
        <div className="news-card__content">
          <time dateTime={date} className="news-card__date">
            {formattedDate}
          </time>
          <h3 className="news-card__title">{title}</h3>
          <p className="news-card__text">{description}</p>
          <p className="news-card__source">{source}</p>
        </div>
      </article>
    </a>
  );
}

export default NewsCard;
