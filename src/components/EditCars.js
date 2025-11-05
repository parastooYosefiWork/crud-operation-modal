import React, { useState } from "react";
import { Button } from "react-bootstrap";
import CarForm from "./CarForm";

function EditCars({ car, onEdit }) {
  const [show, setShow] = useState(false);
  const [id, setId] = useState(car.id);
  const [title, setTitle] = useState(car.title);
  const [description, setDescription] = useState(car.description);
  const [date, setDate] = useState(car.date);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedCar = { id, title, description, date: new Date().toISOString() };

    fetch(`http://localhost:8000/cars/${car.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedCar),
    })
      .then(() => {
        handleClose();
        onEdit?.();
        alert("Car updated successfully!");
      })
      .catch((err) => console.log(err.message));
  };

  return (
    <>
      <Button variant="outline-primary" onClick={handleShow}>
        Edit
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
        disabledId={true}
        buttonColor="success"
        buttonText="Update"
      />
    </>
  );
}

export default EditCars;
