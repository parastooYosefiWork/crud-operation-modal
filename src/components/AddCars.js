import React, { useState } from "react";
import { Button } from "react-bootstrap";
import CarForm from "./CarForm";

function AddCars({ onAdd }) {
  const [show, setShow] = useState(false);
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date().toISOString());

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCar = { id, title, description, date: new Date().toISOString() };

    fetch("http://localhost:8000/cars", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(newCar),
    })
      .then(() => {
        handleClose();
        onAdd?.();
        setId("");
        setTitle("");
        setDescription("");
      })
      .catch((err) => console.log(err.message));
  };

  return (
    <>
      <Button variant="primary" className="my-3" onClick={handleShow}>
        Add New Car
      </Button>

      <CarForm
        show={show}
        handleClose={handleClose}
        handleSubmit={handleSubmit}
        id={id}
        setId={setId}
        title={title}
        setTitle={setTitle}
        description={description}
        setDescription={setDescription}
        date={date}
        setDate={setDate}
        disabledId={false}
        buttonColor="success"
        buttonText="Save"
      />
    </>
  );
}

export default AddCars;
