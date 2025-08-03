import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    fetch("http://localhost/PHPAPI/api/post/read.php")
      .then(res => res.json())
      .then(data => setPosts(data.posts || []));

    fetch("http://localhost/PHPAPI/api/topic/read.php")
      .then(res => res.json())
      .then(data => setTopics(data.topics || []));
  }, []);

  const getTopic = (id) => topics.find(tp => String(tp.id) === String(id));

  return (
    <div className="news-list-container" style={{maxWidth: 900, margin: "auto", padding: 20}}>
      <h2 style={{marginBottom: 24}}>bài viết nổi bật</h2>
      <div className="news-grid" style={{display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))"}}>
        {posts.map(post => {
          const topic = getTopic(post.topic_id);
          return (
            <Link
              key={post.id}
              to={`/tin-tuc/${post.id}`}
              className="news-card"
              style={{
                display: "block", background: "#fff", borderRadius: 10, boxShadow: "0 2px 8px #eee",
                padding: 18, textDecoration: "none", color: "#222", transition: "box-shadow 0.2s"
              }}
            >
              <img src={post.thumbnail || "/logo.png"} alt="" style={{width: "100%", height: 140, objectFit: "cover", borderRadius: 8, marginBottom: 12}} />
              <div style={{fontSize: 13, color: "#668", marginBottom: 6}}>{topic?.name || "Chủ đề"}</div>
              <div style={{fontWeight: 700, fontSize: 18, marginBottom: 6}}>{post.title}</div>
              <div style={{fontSize: 15, color: "#555", marginBottom: 10}}>{topic?.description || ""}</div>
              <div style={{fontSize: 14, color: "#888"}}>{post.created_at?.slice(0,10) || ""}</div>
            </Link>
          )
        })}
      </div>
    </div>
  );
};

export default PostList;
