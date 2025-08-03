import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../css/LatestPosts.css";

const LatestPosts = () => {
  const [posts, setPosts] = useState([]);
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    fetch("http://localhost/PHPAPI/api/post/getList.php?limit=3")
      .then(res => res.json())
      .then(data => setPosts(data.posts || data.data || [])); // data.data nếu API trả về dạng khác

    fetch("http://localhost/PHPAPI/api/topic/read.php")
      .then(res => res.json())
      .then(data => setTopics(data.topics || []));
  }, []);

  const getTopic = (id) => topics.find(tp => String(tp.id) === String(id));

  return (
    <section className="latest-posts-section">
      <div className="latest-posts-center">
        <h2 className="latest-title">Bài viết mới nhất</h2>
        <div className="latest-posts-list">
          {posts.length === 0 && <div>Không có bài viết mới.</div>}
          {posts.map(post => {
            const topic = getTopic(post.topic_id);
            return (
              <Link key={post.id} to={`/bai-viet/${post.id}`} className="post-row-card">
                <div className="post-thumb-col">
                  <img
                    src={post.thumbnail || "/logo.png"}
                    alt={post.title}
                    className="post-thumbnail"
                  />
                </div>
                <div className="post-info-col">
                  <div className="post-topic">{topic?.name || "Chủ đề"}</div>
                  <h3 className="post-title">{post.title}</h3>
                  <div className="post-excerpt">{topic?.description || ""}</div>
                  <div className="post-meta">{post.created_at?.slice(0, 10) || ""}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LatestPosts;
