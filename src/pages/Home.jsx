import React, { useEffect, useState } from "react";
import appwriteService from "../appwrite/config";
import { Container, PostCard } from "../components";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    appwriteService.getPosts().then((posts) => {
      if (posts) {
        setPosts(posts.rows);
      }
    });
  }, []);

  if (posts.length === 0) {
    return (
      <div className="w-full min-h-[60vh] py-16 mt-4 text-center bg-slate-50">
        <Container>
          <div className="flex flex-wrap">
            <div className="p-2 w-full">
              <h1 className="text-3xl font-bold text-slate-900">
                Login to read posts
              </h1>
              <p className="mt-3 text-slate-600">
                Sign in to explore and read interesting posts.
              </p>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen py-8 bg-slate-50">
      <Container>
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900">Latest Posts</h1>
          <p className="mt-2 text-slate-600">
            Explore the latest posts from our community.
          </p>
        </div>

        <div className="flex flex-wrap">
          {posts.map((post) => (
            <div key={post.$id} className="p-2 w-full sm:w-1/2 lg:w-1/4">
              <PostCard {...post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Home;
