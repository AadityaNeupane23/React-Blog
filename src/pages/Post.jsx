import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);

  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then((post) => {
        if (post) setPost(post);
        else navigate("/");
      });
    } else navigate("/");
  }, [slug, navigate]);

  const deletePost = () => {
    appwriteService.deletePost(post.$id).then((status) => {
      if (status) {
        appwriteService.deleteFile(post.featuredImage);
        navigate("/");
      }
    });
  };

  return post ? (
    <div className="w-full min-h-screen py-8 bg-slate-50">
      <Container>
        {/* Featured Image */}
        <div className="w-full flex justify-center mb-8 relative bg-white border border-slate-200 rounded-xl p-3 shadow-sm">
          <img
            src={appwriteService.getFileView(post.featuredImage)}
            alt={post.title}
            className="w-full max-h-[500px] object-cover rounded-lg"
          />

          {/* Author Actions */}
          {isAuthor && (
            <div className="absolute right-5 top-5 flex gap-2">
              <Link to={`/edit-post/${post.$id}`}>
                <Button bgColor="bg-blue-600" className="hover:bg-blue-700">
                  Edit
                </Button>
              </Link>

              <Button
                bgColor="bg-red-600"
                className="hover:bg-red-700"
                onClick={deletePost}
              >
                Delete
              </Button>
            </div>
          )}
        </div>

        {/* Post Title */}
        <div className="w-full mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            {post.title}
          </h1>
        </div>

        {/* Post Content */}
        <div className="w-full bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm">
          <div className="browser-css text-slate-700">
            {parse(post.content)}
          </div>
        </div>
      </Container>
    </div>
  ) : null;
}
