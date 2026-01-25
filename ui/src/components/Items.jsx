import { useEffect, useState } from "react";
import Item from "./Item";
import AddModal from "./AddModal";
import Alert from "./Alert";
import { useNotification } from "./helpers/NotificationContext";
import { useUpdate } from "./helpers/UpdateContext";

function Items() {
  const [items, setItems] = useState([]);
  const { update } = useUpdate();
  const { notification, setNotification } = useNotification();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("https://todoapp-server-rxqk.onrender.com/items")
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching items:", err);
        setNotification([0, "Error fetching data"]);
        setLoading(false);
      });
  }, [update]);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null); // hide after 3s
    }, 3000);

    return () => clearTimeout(timer); // cleanup
  }, [notification]);

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <>
      <ul className="list bg-base-100 rounded-box shadow-md max-h-100 overflow-y-auto">
        <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
          Today's list
        </li>

        {items.map((item) =>
          item.status ? (
            <Item
              key={item.id}
              {...item}
              onDelete={handleDelete}
              finish={true}
            />
          ) : (
            <Item
              key={item.id}
              {...item}
              onDelete={handleDelete}
              finish={false}
            />
          ),
        )}
      </ul>
      <AddModal />
      <Alert />
    </>
  );
}

export default Items;
