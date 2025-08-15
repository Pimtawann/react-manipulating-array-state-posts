import { postData } from "../raw-data/post-data";
import { useState } from "react";



function Posts() {
  const postList = [...postData];

  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      <div class="post-list">
      {postList.map((post,index) => (
          <div class="post-item">
            <div class="post-header">
              <h2>{post.title} #{post.id}</h2>
              <div class="post-social-media-stats">
                <span class="stats-topic">Likes: </span>
                <span class="post-likes">{post.likes}</span>
              </div>
            </div>
            <p class="post-content">
              {post.content}
            </p>
            <div class="post-actions">
              <button class="like-button">Like</button>
              <button class="dislike-button">Dislike</button>
            </div>
          </div>
      ))}
      </div>
    </div>
  );
}

export default Posts;
