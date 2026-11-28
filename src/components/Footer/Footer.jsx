import React from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo";

function Footer() {
  return (
    <footer className="bg-slate-800 border-t border-slate-700">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Logo and description */}
          <div>
            <div className="mb-3">
              <Logo width="100px" />
            </div>
            <p className="text-sm text-slate-400">
              A place to share your thoughts and stories.
            </p>
          </div>

          {/* Navigation links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>

            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              <li>
                <Link
                  to="/"
                  className="text-sm text-slate-300 hover:text-blue-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/all-posts"
                  className="text-sm text-slate-300 hover:text-blue-400 transition-colors"
                >
                  All Posts
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-slate-700 pt-6 text-center">
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
