import { useState } from "react";
import "./SearchForm.css";

function SearchForm({ onSearchSubmit }) {
  const [keyword, setKeyword] = useState("");
  const [hasValidationError, setHasValidationError] = useState(false);

  const handleChange = (e) => {
    setKeyword(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (keyword.trim() === "") {
      setHasValidationError(true);
      return;
    }

    onSearchSubmit(keyword);
    setKeyword("");
    setHasValidationError(false);
  };

  return (
    <section className="search-form">
      <div className="search-form__content">
        <hgroup>
          <h1 className="search-form__title">What's going on in the world?</h1>
          <p className="search-form__subtext">
            Find the latest news on any topic and save them in your personal
            account.
          </p>
        </hgroup>
        <form className="search-form__form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="search-form__input"
            value={keyword}
            onChange={handleChange}
            placeholder="Enter topic"
          ></input>
          <button type="submit" className="search-form__submit-button">
            Search
          </button>
          {hasValidationError && (
            <span className="search-form__error">Please enter a keyword</span>
          )}
        </form>
      </div>
      <div className="search-form__overlay"></div>
    </section>
  );
}

export default SearchForm;
