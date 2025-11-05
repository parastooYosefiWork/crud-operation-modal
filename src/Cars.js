import { useEffect, useState } from "react";
import EditCars from "./components/EditCars";
import AddCars from "./components/AddCars";
import Table from "react-bootstrap/Table";
import DeleteCars from "./components/DeleteCars";

function Cars() {
  const [cars, setCars] = useState([]);

  const getCars = () => {
    fetch("http://localhost:8000/cars")
      .then((res) => res.json())
      .then((data) => setCars(data))
      .catch((err) => console.log(err.message));
  };

  useEffect(() => {
    getCars();
  }, []);

  return (
    <section>
      <div className="container">
        <h1 className="text-center my-3">CRUD Operation using React | Modal </h1>
        <div>
          <AddCars onAdd={getCars} />
        </div>
        <Table striped bordered hover >
          <thead>
            <tr>
              <th>No</th>
              <th>id</th>
              <th>title</th>
              <th>Desc</th>
              <th>Date Create</th>
              <th>Action Button</th>
            </tr>
          </thead>
          <tbody>
            {cars &&
              cars
                .filter((item) => item.id)
                .map((item, index) => (
                  <tr key={`${item.id}-${index}`}>
                    <td>{index + 1}</td>
                    <td>{item.id}</td>
                    <td>{item.title}</td>
                    <td>{item.description}</td>
                    <td>{item.date}</td>
                    <td>
                      <EditCars car={item} onEdit={getCars} />
                      <DeleteCars id={item.id} onDelete={getCars} />
                    </td>
                  </tr>
                ))}
          </tbody>
        </Table>
      </div>
    </section>
  );
}

export default Cars;
