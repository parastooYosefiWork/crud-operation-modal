import React from "react";
import Button from "react-bootstrap/Button";

function DeleteCars({ id, onDelete }) {
  const handleDelete = () => {
    if (!window.confirm("Are you sure you want to delete this car?")) return;

    fetch(`http://localhost:8000/cars/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        if (onDelete) onDelete();
      })
      .catch((err) => console.log(err.message));
  };

  return <Button variant="danger" className="ms-2" onClick={handleDelete}>Delete</Button>;
}

export default DeleteCars;
