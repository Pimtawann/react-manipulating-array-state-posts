import { postData } from "../raw-data/post-data";
import { useState } from "react";


function Posts() {

  
  const postList = [...postData];
  const [postLike, setPostLike] = useState(postList.map(post => post.likes));

  function handleLike(index) {
    setPostLike(prevLikes => {
      const newLikes = [...prevLikes];
      newLikes[index] = newLikes[index] + 1;
      return newLikes;
    });
  }

  function handleDislike(index) {
    setPostLike(prevLikes => {
      const newLikes = [...prevLikes];
      if (newLikes[index] > 0) {
        newLikes[index] = newLikes[index] - 1;
      }
      return newLikes;
    });
  }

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
                <span class="post-likes" value={postLike[index]}>{postLike[index]}</span>
              </div>
            </div>
            <p class="post-content">
              {post.content}
            </p>
            <div class="post-actions">
              <button class="like-button" onClick={() => handleLike(index)}>Like</button>
              <button class="dislike-button" onClick={() => handleDislike(index)}>Dislike</button>
            </div>
          </div>
      ))}
      </div>
    </div>
  );
}

export default Posts;
