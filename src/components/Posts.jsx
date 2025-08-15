import { useState } from "react";
import { postData } from "../raw-data/post-data";

export default function Posts() {

  const [posts, setPosts] = useState(postData);


  const handleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
  };


  const handleDislike = (id) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, likes: Math.max(0, p.likes - 1) } : p
      )
    );
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>

      <div className="post-list">
        {posts.map((post) => (
          <article key={post.id} className="post-item">
            <div className="post-header">
              <h2>{post.title}</h2>
              <div className="post-social-media-stats">
                <span className="stats-topic">Likes: </span>
                <span className="post-likes">{post.likes}</span>
              </div>
            </div>

            <p className="post-content">{post.content}</p>

            <div className="post-actions">
              <button
                className="like-button"
                onClick={() => handleLike(post.id)} 
              >
                Like
              </button>
              <button
                className="dislike-button"
                onClick={() => handleDislike(post.id)}
              >
                Dislike
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}