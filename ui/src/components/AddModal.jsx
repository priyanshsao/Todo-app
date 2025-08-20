import { useRef, useState } from "react";

function AddModal({updatefunc, update, setNotification}) {
  const [loading, setLoading] = useState(false);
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

    fetch(`/api/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title,
        description: description,
        date: date,
        icon: "", // leave empty → will get default
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Created:", data);
        setLoading(false);
        document.getElementById("my_modal_3").close();
        updatefunc(!update);
        setNotification("item created successfully");
      })
      .catch((err) => {
        console.error("Error creating item:", err);
        setLoading(false);
        setNotification("Error creating item");
      });
};

 function dateConv() {
  const input = dateref.current.value; // example date string
  const date = new Date(input);

  // Format to "12 May"
  const options = { day: "2-digit", month: "short" };
  const output = date.toLocaleDateString("en-US", options);
  return output;
 };
  
  return (
    <>
      {/* You can open the modal using document.getElementById('ID').showModal() method */}
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>
          <h3 className="font-bold text-lg text-center">Add item</h3>

          <label className="input m-4">
            <span className="label">Title</span>
            <input ref={titleref} type="text" placeholder="shopping, study, cooking etc" />
          </label>

          <input ref={descriptionref} placeholder="enter description..."type="text" className="input m-4" />
          <input ref={dateref} type="date" className="input m-4" />

          <button
            className="btn btn-primary block mx-auto w-40"
            onClick={create}
            disabled={loading}
          >
            {loading ? (
              <span className="loading loading-spinner loading-xs"></span>
            ) : 
              <span>Create</span>
            }
          </button>
        </div>
      </dialog>
    </>
  );
}

export default AddModal;
