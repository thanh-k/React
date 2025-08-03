import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PostService from '../../../services/postService';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await PostService.getById(id);
      setPost(res.post || res.data);
    })();
  }, [id]);

  if (!post) return <div>Đang tải dữ liệu...</div>;

  return (
    <div className="content-panel">
      <div className="page-header">
        <h2>Chi tiết Bài viết #{post.id}</h2>
      </div>
      <table className="admin-table detail-table">
        <tbody>
          <tr>
            <th>ID</th>
            <td>{post.id}</td>
          </tr>
          <tr>
            <th>Tiêu đề</th>
            <td>{post.title}</td>
          </tr>
          <tr>
            <th>Mô tả</th>
            <td>{post.description}</td>
          </tr>
          <tr>
            <th>Ngày tạo</th>
            <td>{post.created_at ? new Date(post.created_at).toLocaleString() : "---"}</td>
          </tr>
          <tr>
            <th>Cập nhật lần cuối</th>
            <td>{post.updated_at ? new Date(post.updated_at).toLocaleString() : "---"}</td>
          </tr>
        </tbody>
      </table>
      <div className="mt-3">
        <Link to="/admin/post" className="btn btn-secondary">
          Danh sách Bài viết
        </Link>
      </div>
    </div>
  );
};

export default PostDetail;
