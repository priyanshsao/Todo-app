import { useRef, useState } from "react";
import { useNotification } from "./helpers/NotificationContext";
import { useUpdate } from "./helpers/UpdateContext";

function AddModal() {
  const { update, callUpdate } = useUpdate();
  const [loading, setLoading] = useState(false);
  const { setNotification } = useNotification();

  const titleref = useRef();
  const descriptionref = useRef();
  const dateref = useRef();

  function create(e) {
    setLoading(true);
    e.preventDefault();

    let title = titleref.current.value;
    let description = descriptionref.current.value;
    let date = dateConv();
    console.log(date);

    fetch("https://todoapp-server-rxqk.onrender.com/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: 0,
        title: title,
        description: description,
        date: date,
        icon: "",
        Status: false,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Created:", data);
        setLoading(false);
        document.getElementById("my_modal_3").close();
        callUpdate(!update);
        setNotification([1, "item created successfully"]);
      })
      .catch((err) => {
        console.error("Error creating item:", err);
        setLoading(false);
        document.getElementById("my_modal_3").close();
        setNotification([0, "Error creating item"]);
      });
  }

  function dateConv() {
    const input = dateref.current.value;
    const date = new Date(input);

    const options = { day: "2-digit", month: "short" };
    const output = date.toLocaleDateString("en-US", options);
    return output;
  }

  return (
    <>
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>
          <h3 className="font-bold text-lg text-center">Add item</h3>

          <label className="input m-4">
            <span className="label">Title</span>
            <input
              ref={titleref}
              type="text"
              placeholder="shopping, study, cooking etc"
            />
          </label>

          <input
            ref={descriptionref}
            placeholder="enter description..."
            type="text"
            className="input m-4"
          />
          <input ref={dateref} type="date" className="input m-4" />

          <button
            className="btn btn-primary block mx-auto w-40"
            onClick={create}
            disabled={loading}
          >
            {loading ? (
              <span className="loading loading-spinner loading-xs"></span>
            ) : (
              <span>Create</span>
            )}
          </button>
        </div>
      </dialog>
    </>
  );
}

export default AddModal;
