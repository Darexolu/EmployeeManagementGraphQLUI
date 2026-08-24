import { useMutation, useQuery } from "@apollo/client/react";
import {
  GET_EMPLOYEES,
  DELETE_EMPLOYEE
} from "../graphql/employeeQueries";

function EmployeeList({ onEdit }) {
  const { loading, error, data } = useQuery(GET_EMPLOYEES);

  const [deleteEmployee] = useMutation(DELETE_EMPLOYEE, {
    refetchQueries: [{ query: GET_EMPLOYEES }]
  });

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      await deleteEmployee({
        variables: {
          id
        }
      });
    } catch (error) {
      console.error(error);
      alert("Failed to delete employee");
    }
  };

  if (loading) {
    return <p>Loading employees...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div>
      <h2>Employees</h2>

      {data.employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Reviews</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.firstName}</td>
                <td>{employee.lastName}</td>
                <td>{employee.email}</td>

                <td>
                  {employee.reviews?.length || 0}
                </td>

                <td>
                  <button onClick={() => onEdit(employee)}>
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(employee.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default EmployeeList;