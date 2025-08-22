import { useState, useEffect } from "react";
import CategoryForm from "./Components/CategoryForm.jsx";
import NewsCard from "./Components/NewsCard.jsx";
import "./App.css"; // One CSS file for everything

function App() {
  const [category, setCategory] = useState("general");
  const [articles, setArticles] = useState([]);

  const API_KEY = "8672b02f5d0a4b6587ead90d364fc650";

  const fetchNews = (cat) => {
    fetch(
      `https://gnews.io/api/v4/top-headlines?category=${cat}&lang=en&apikey=${API_KEY}`
    )
      .then((res) => res.json())
      .then((data) => {
        setArticles(data.articles || []);
      })
      .catch((err) => {
        console.error("Error fetching news:", err);
      });
  };

  useEffect(() => {
    fetchNews(category);
  }, []);

  return (
    <div className="app-container">
      <h1 className="main-title">Breaking News!</h1>
      <CategoryForm
        onCategoryChange={(cat) => {
          setCategory(cat);
          fetchNews(cat);
        }}
      />
      <div className="news-list">
        {articles.length > 0 ? (
          articles.map((article, index) => (
            <NewsCard key={index} article={article} />
          ))
        ) : (
          <p className="no-news">No news found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
