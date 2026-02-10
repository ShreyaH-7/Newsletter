import React, { useState, useEffect } from "react";

function News() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_KEY = import.meta.env.VITE_API_KEY;

  const fetchNews = async () => {
    try {
      const res = await fetch(
        `https://newsdata.io/api/1/latest?apikey=${API_KEY}&q=technology&language=en`
      );

      const data = await res.json();
      console.log(data);

      if (data.results) {
        setArticles(data.results);
      }

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <div className="news-container">
      <h1>Latest Tech News</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="news-grid">
          {articles.map((item, index) => (
            <div key={index} className="news-card">
              
              {/* IMAGE */}
              {item.image_url && (
                <img
                  src={item.image_url}
                  alt="news"
                  className="news-image"
                />
              )}

              {/* TITLE */}
              <h3>{item.title}</h3>

              {/* DESCRIPTION */}
              <p>{item.description}</p>

              {/* LINK */}
              {item.link && (
                <a href={item.link} target="_blank" rel="noreferrer">
                  Read More →
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default News;
