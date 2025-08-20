import { useState } from "react";

function Item({ id, title, description,  onDelete, icon, date, notification, setNotification}) {
  const [loading, setLoading] = useState(false);
  
  const handleDelete = async (id) => {
    setLoading(true);

    fetch(`/api/items/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          let notify = "item deleted successfully";
          setLoading(false);
          onDelete(id);
          setNotification(notify);
        } else {
          let notify = "item deletion unsuccessfull";
          setLoading(false);
          setNotification(notify);
        }
      })
      .catch((err) => console.error("Error deleting item:", err));
  };

  return (
    <li className="list-row">
      <div>
        <img className="size-10 rounded-box" src={icon} />
      </div>
      <div>
        <div>{title}</div>
        <div className="text-xs uppercase font-semibold opacity-60">
          {description}
        </div>
        <div className="badge badge-outline badge-xs badge-primary">
          {date}
        </div>
      </div>
      <button className="btn btn-circle btn-ghost">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#4e1fd1"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-circle-check-big-icon lucide-circle-check-big"
        >
          <path d="M21.801 10A10 10 0 1 1 17 3.335" />
          <path d="m9 11 3 3L22 4" />
        </svg>
      </button>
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
