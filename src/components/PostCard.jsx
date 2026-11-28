import React from "react";
import appwriteService from "../appwrite/config";
import { Link } from "react-router-dom";

function PostCard({ $id, title, featuredImage }) {
  return (
    <Link to={`/post/${$id}`}>
      <div className="w-full h-full bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
        <div className="w-full h-36 mb-4 overflow-hidden rounded-lg bg-slate-100">
          <img
            src={appwriteService.getFileView(featuredImage)}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors duration-200">
          {title}
        </h2>
      </div>
    </Link>
  );
}

export default PostCard;
