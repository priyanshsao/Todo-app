import { useEffect, useState } from "react";
import Item from "./Item";
import AddModal from "./AddModal";
import Alert from "./Alert";

  

function Items() {

    const [items, setItems] = useState([]);
    const [update, callUpdate] = useState(false);
    const [notification, setNotification] = useState(null);
  useEffect(() => {
    fetch(`/api/items`)
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error("Error fetching items:", err));
  }, [update]);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null);  // hide after 3s
    }, 3000);

    return () => clearTimeout(timer); // cleanup
  }, [notification]);

  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };


  return (
    <>
    <ul className="list bg-base-100 rounded-box shadow-md max-h-100 overflow-y-auto">
      <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
        Today's list
      </li>

      {items.map((item) => (
        <Item key={item.id} {...item} onDelete = {handleDelete} notification={notification} setNotification={setNotification}/>
      ))}
    </ul>
    <AddModal update= {update} updatefunc = {callUpdate} setNotification={setNotification} />
    <Alert value={notification}/>
    </>
  );
}

export default Items;