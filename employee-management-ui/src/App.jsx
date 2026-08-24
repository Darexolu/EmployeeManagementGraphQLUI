import { useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import EditEmployee from "./components/EditEmployee";

function App() {
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      {selectedEmployee ? (
        <EditEmployee
          employee={selectedEmployee}
          onCancel={() => setSelectedEmployee(null)}
        />
      ) : (
        <EmployeeForm />
      )}

      <hr />

      <EmployeeList
        onEdit={(employee) => setSelectedEmployee(employee)}
      />
    </div>
  );
}

export default App;