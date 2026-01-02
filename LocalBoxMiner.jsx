import React, { useEffect, useState } from "react";

const LocalBoxMiner = () => {
  const [state, setState] = useState({
    name: "",
    email: "",
  });

  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const localData = JSON.parse(localStorage.getItem("userData"));
    const sessionData = JSON.parse(sessionStorage.getItem("userData"));
    setData (localData || sessionData || []);
  }, []);

  useEffect(() => {
    localStorage.setItem("userData", JSON.stringify(data));
    sessionStorage.setItem("userData", JSON.stringify(data));
  }, [data]);

  function handleChange(e) {
    setState({ ...state, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!state.name || !state.email) return;

    if (editIndex !== null) {
      const updated = data.map(function (item, i) {
        return i === editIndex ? state : item;
      });
      setData(updated);
      setEditIndex(null);
    } else {
      setData([...data, state]);
    }

    setState({ name: "", email: "" });
  }

  function handleEdit(index) {
    setState(data[index]);
    setEditIndex(index);
  }

  function handleDelete(index) {
    const filteredData = data.filter(function (_, i) {
      return i !== index;
    });
    setData(filteredData);
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg rounded-4">
            <div className="card-body p-4">
              <h3 className="text-center fw-bold mb-4">
                User CRUD (Local + Session)
              </h3>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={state.name}
                    onChange={handleChange}
                    className="form-control rounded-pill"
                    placeholder="Enter name"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={state.email}
                    onChange={handleChange}
                    className="form-control rounded-pill"
                    placeholder="Enter email"
                  />
                </div>

                <button className="btn btn-dark w-100 rounded-pill">
                  {editIndex !== null ? "Update User" : "Add User"}
                </button>
              </form>
            </div>
          </div>

          <div className="card mt-4 shadow-sm rounded-4">
            <div className="card-body">
              <h5 className="fw-bold mb-3">User List</h5>

              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map(function (item, index) {
                    return (
                      <tr key={index}>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td className="text-end">
                          <button
                            className="btn btn-sm btn-outline-primary me-2 rounded-pill"
                            onClick={() => handleEdit(index)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger rounded-pill"
                            onClick={() => handleDelete(index)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}

                  {data.length === 0 && (
                    <tr>
                      <td colSpan="3" className="text-center text-muted">
                        No users found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocalBoxMiner;
