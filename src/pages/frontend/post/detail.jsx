import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [topic, setTopic] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);

  useEffect(() => {
    fetch(`http://localhost/PHPAPI/api/post/read_one.php?id=${id}`)
      .then(res => res.json())
      .then(data => {
        setPost(data.post);
        if (data.post?.topic_id) {
          fetch(`http://localhost/PHPAPI/api/topic/read_one.php?id=${data.post.topic_id}`)
            .then(res => res.json())
            .then(topicData => setTopic(topicData.topic || topicData));

          fetch(`http://localhost/PHPAPI/api/post/getlist.php?topic_id=${data.post.topic_id}&limit=5`)
            .then(res => res.json())
            .then(listData => setRelatedPosts(
              (listData.posts || []).filter(item => String(item.id) !== String(data.post.id))
            ));
        }
      });
  }, [id]);

  if (!post) return <div>Đang tải...</div>;
  if (post && !post.id) return <div>Không tìm thấy bài viết.</div>;

  return (
    <div style={{maxWidth: 900, margin: "auto", padding: 24}}>      
      <div style={{fontSize: 28, fontWeight: 700, marginBottom: 10}}>{post.title}</div>
      <div style={{fontSize: 15, color: "#668", marginBottom: 5}}>{topic?.name || "Không có chủ đề"}</div>
      <div style={{color: "#777", fontStyle: "italic", marginBottom: 12}}>{post.description}</div>
      <img src={post.thumbnail || "/logo.png"} alt="" style={{width: "100%", maxHeight: 350, objectFit: "cover", borderRadius: 12, marginBottom: 18}} />
      <div style={{fontSize: 17, color: "#333", lineHeight: 1.6, marginBottom: 26}} dangerouslySetInnerHTML={{__html: post.content}} />

      <h3 style={{marginTop: 30, marginBottom: 14}}>bài viết đề xuất</h3>
      <div style={{display: "flex", gap: 18, flexWrap: "wrap"}}>
        {relatedPosts.map(rp => (
          <Link to={`/tin-tuc/${rp.id}`} key={rp.id}
            style={{flex: "0 0 200px", background: "#f7f7f9", borderRadius: 8, padding: 12, textDecoration: "none", color: "#222"}}
          >
            <img src={rp.thumbnail || "/logo.png"} alt="" style={{width: "100%", height: 80, objectFit: "cover", borderRadius: 5, marginBottom: 6}} />
            <div style={{fontWeight: 600, fontSize: 15}}>{rp.title}</div>
            <div style={{fontSize: 13, color: "#666"}}>{rp.created_at?.slice(0,10) || ""}</div>
          </Link>
        ))}
      </div>
      <div style={{marginBottom: 16}}>
        <Link to="/bai-viet" style={{color: "#07c", fontWeight: 600}}>← Quay lại bài viết</Link>
      </div>
      <div style={{marginBottom: 16}}>
        <Link to="/" style={{color: "#07c", fontWeight: 600}}>← Quay lại trang chủ</Link>
      </div>
    </div>
  )
};

export default PostDetail;
