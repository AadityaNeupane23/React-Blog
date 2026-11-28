import React from "react";
import { Container, Logo, LogoutBtn } from "../index";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();

  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
    },
  ];

  return (
    <header className="py-3 bg-white border-b border-slate-200 shadow-sm">
      <Container>
        <nav className="flex items-center">
          <div className="mr-4">
            <Link to="/">
              <Link to="/" className="flex flex-col">
                <span className="text-2xl font-bold text-blue-600">
                  BlogSpace
                </span>
                <span className="text-xs text-slate-500">
                  Share your thoughts. Explore stories.
                </span>
              </Link>
            </Link>
          </div>

          <ul className="flex items-center ml-auto gap-2">
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.slug)}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                      item.name === "Add Post"
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    {item.name}
                  </button>
                </li>
              ) : null,
            )}

            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

export default Header;
