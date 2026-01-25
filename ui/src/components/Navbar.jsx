import { Plus } from "lucide-react";

function Navbar() {
  return (
    <div className="navbar  shadow-sm  bg-primary text-primary-content">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a
                onClick={() =>
                  document.getElementById("my_modal_3").showModal()
                }
              >
                Add item
              </a>
            </li>
            <li>
              <a>Edit</a>
              <ul className="p-2">
                <li>
                  <a>Delete all</a>
                </li>
                <li>
                  <a>New folder</a>
                </li>
              </ul>
            </li>
            <li>
              <a></a>
            </li>
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">T0D0</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <a
              onClick={() => document.getElementById("my_modal_3").showModal()}
            >
              Add item
            </a>
          </li>
          <li>
            <details>
              <summary>Edit items</summary>
              <ul className="p-2">
                <li>
                  <a>Delete all</a>
                </li>
                <li>
                  <a>New folder</a>
                </li>
              </ul>
            </details>
          </li>
          <li>
            <a>log out</a>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <a className="btn">Signup</a>
      </div>
      <button
        className="btn btn-lg btn-primary btn-circle shadow-3xl shadow-amber-50 absolute right-9 bottom-5 z-10 transition-transform duration-300 hover:rotate-90"
        onClick={() => document.getElementById("my_modal_3").showModal()}
      >
        <Plus />
      </button>
    </div>
  );
}

export default Navbar;
