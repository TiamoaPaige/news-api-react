function NewsCard({ article }) {
  return (
    <div className="news-card">
      <h2 className="news-title">{article.title}</h2>
      <p className="news-description">{article.description}</p>
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="news-link"
      >
        Read more
      </a>
    </div>
  );
}

export default NewsCard;
