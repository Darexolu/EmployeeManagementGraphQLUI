import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import {
  UPDATE_EMPLOYEE,
  GET_EMPLOYEES
} from "../graphql/employeeQueries";

function EditEmployee({ employee, onCancel }) {
  const [firstName, setFirstName] = useState(employee.firstName);
  const [lastName, setLastName] = useState(employee.lastName);
  const [email, setEmail] = useState(employee.email);

  const [updateEmployee, { loading }] = useMutation(
    UPDATE_EMPLOYEE,
    {
      refetchQueries: [{ query: GET_EMPLOYEES }]
    }
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateEmployee({
        variables: {
          id: employee.id,
          employee: {
            firstName,
            lastName,
            email,
            reviews: []
          }
        }
      });

      alert("Employee updated successfully");

      onCancel();
    } catch (error) {
      console.error(error);
      alert("Failed to update employee");
    }
  };

  return (
    <div>
      <h2>Edit Employee</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>First Name</label>

          <input
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Last Name</label>

          <input
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Updating..." : "Update Employee"}
        </button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditEmployee;