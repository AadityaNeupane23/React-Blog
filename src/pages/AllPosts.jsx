import React, { useState, useEffect } from "react";
import { Container, PostCard } from "../components";
import appwriteService from "../appwrite/config";

function AllPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    appwriteService.getPosts([]).then((posts) => {
      if (posts) {
        setPosts(posts.rows);
      }
    });
  }, []);

  return (
    <div className="w-full min-h-screen py-8 bg-slate-50">
      <Container>
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900">All Posts</h1>
          <p className="mt-2 text-slate-600">
            Explore all the posts from our community.
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="text-center py-12 text-slate-500">
            No posts available yet.
          </p>
        ) : (
          <div className="flex flex-wrap">
            {posts.map((post) => (
              <div key={post.$id} className="p-2 w-full sm:w-1/2 lg:w-1/4">
                <PostCard {...post} />
              </div>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

export default AllPosts;
