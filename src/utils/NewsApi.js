export class NewsApi {
  _baseUrl;
  _apiKey;
  _weekPriorDate;
  _currentDate;

  constructor() {
    this._apiKey = import.meta.env.VITE_NEWS_API_KEY;
    this._baseUrl =
      import.meta.env.MODE === "production"
        ? "https://news-api-proxy.up.railway.app/news/v2/everything"
        : "https://newsapi.org/v2/everything";
  }

  _checkResponse(res) {
    if (!res.ok) {
      throw new Error(`Error: ${res.status}`);
    }
    return res.json();
  }

  async getArticles(keyword) {
    const today = new Date();
    const past = new Date();

    past.setDate(today.getDate() - 7);

    this._weekPriorDate = past.toLocaleDateString("sv");
    this._currentDate = today.toLocaleDateString("sv");

    console.log(keyword);

    try {
      const response = await fetch(
        `${this._baseUrl}?q=${encodeURIComponent(keyword)}&from=${this._weekPriorDate}&to=${this._currentDate}&pageSize=100&apiKey=${this._apiKey}`,
      );

      return this._checkResponse(response);
    } catch (error) {
      console.error(`Error: ${error.message}`);
      throw error;
    }
  }
}
