import React, { useState } from "react";
import { Form, Button, Modal } from "react-bootstrap";

function CarForm({
  show,
  handleClose,
  handleSubmit,
  id,
  setId,
  title,
  setTitle,
  description,
  setDescription,
  date,
  disabledId = false,
  buttonColor = "success",
  buttonText = "Save",
}) {
  const [validation, setValidation] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setValidation(true);

    if (!id || !title || !description) {
      return;
    }

    handleSubmit(e);
  };

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>Car Form</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={onSubmit}>
          <Form.Label htmlFor="id">Id:</Form.Label>
          <Form.Control
            type="text"
            required
            disabled={disabledId}
            id="id"
            className="mb-1"
            value={id}
            onChange={(e) => setId(e.target.value)}
            onMouseDown={() => setValidation(true)}
          />
          {id.length === 0 && validation && (
            <div className="text-danger mb-2">Please enter id</div>
          )}

          <Form.Label htmlFor="title">Title</Form.Label>
          <Form.Control
            type="text"
            required
            id="title"
            className="mb-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onMouseDown={() => setValidation(true)}
          />
          {title.length === 0 && validation && (
            <div className="text-danger mb-2">Please enter title</div>
          )}

          <Form.Label htmlFor="desc">Description</Form.Label>
          <Form.Control
            as="textarea"
            required
            rows={3}
            id="description"
            className="mb-1"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onMouseDown={() => setValidation(true)}
          />
          {description.length === 0 && validation && (
            <div className="text-danger mb-2">Please enter description</div>
          )}

          <Form.Label htmlFor="date">Date:</Form.Label>
          <Form.Control
            type="text"
            disabled
            id="date"
            className="mb-3"
            value={new Date(date).toLocaleDateString()}
          />

          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button variant={buttonColor} type="submit">
              {buttonText}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default CarForm;
