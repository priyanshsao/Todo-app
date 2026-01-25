import { useNotification } from "./NotificationContext";
import { useUpdate } from "./UpdateContext";

export const useDone = () => {
  const { setNotification } = useNotification();
  const { update, callUpdate } = useUpdate();

  function done(id) {
    fetch(`https://todoapp-server-rxqk.onrender.com/items/done/${id}`, {
      method: "PUT",
    })
      .then((res) => res.json())
      .then(() => {
        console.log("DONE!");
        callUpdate(!update);
        setNotification([1, "Yay! congrat's for completion"]);
      })
      .catch((err) => {
        console.error("Error in marking status", err);
        setNotification([0, "Internal error!"]);
      });
  }

  return done;
};
