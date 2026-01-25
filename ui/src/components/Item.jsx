import { useState } from "react";
import { useDone } from "./helpers/done";
import { useNotification } from "./helpers/NotificationContext";

function Item({ id, title, description, onDelete, icon, date, finish }) {
  const [loading, setLoading] = useState(false);
  const { setNotification } = useNotification();
  const [hovered, setHover] = useState(false);
  const done = useDone();

  const handleDelete = (id) => {
    setLoading(true);

    fetch(`https://todoapp-server-rxqk.onrender.com/items/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          let notify = "Item deleted successfully";
          setLoading(false);
          onDelete(id);
          setNotification([1, notify]);
        } else {
          let notify = "Item deletion unsuccessfull";
          setLoading(false);
          setNotification([0, notify]);
        }
      })
      .catch((err) => {
        console.error("Error deleting item:", err);
        let notify = "Item deletion unsuccessfull";
        setLoading(false);
        setNotification([0, notify]);
      });
  };

  return (
    <li className="list-row">
      <div>
        <button
          className="btn btn-circle btn-ghost"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          disabled={finish}
          onClick={() => done(id)}
        >
          {hovered || finish ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#30cf68"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-circle-check-icon lucide-circle-check"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-circle-icon lucide-circle"
            >
              <circle cx="12" cy="12" r="10" />
            </svg>
          )}
        </button>
      </div>
      <div>
        <div>{title}</div>
        <div className="text-xs uppercase font-semibold opacity-60">
          {description}
        </div>
        <div className="badge badge-outline badge-xs badge-primary">{date}</div>
      </div>

      <button
        className="btn btn-square btn-ghost"
        onClick={() => handleDelete(id)}
      >
        {loading ? (
          <span className="loading loading-spinner loading-xs"></span>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ed2c2c"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-trash-icon lucide-trash"
          >
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
            <path d="M3 6h18" />
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        )}
      </button>
    </li>
  );
}

export default Item;
