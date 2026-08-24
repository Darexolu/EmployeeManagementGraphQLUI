import { gql } from "@apollo/client";

export const GET_EMPLOYEES = gql`
  query {
    employees {
      id
      firstName
      lastName
      email
      reviews {
        id
        rate
        comment
      }
    }
  }
`;

export const GET_EMPLOYEE = gql`
  query GetEmployee($id: Int!) {
    employee(id: $id) {
      id
      firstName
      lastName
      email
      reviews {
        id
        rate
        comment
      }
    }
  }
`;

export const ADD_EMPLOYEE = gql`
  mutation AddEmployee($employee: EmployeeInputType!) {
    addEmployee(employee: $employee) {
      id
      firstName
      lastName
      email
      reviews {
        id
        rate
        comment
      }
    }
  }
`;

export const UPDATE_EMPLOYEE = gql`
  mutation UpdateEmployee($id: ID!, $employee: EmployeeInputType!) {
    updateEmployee(id: $id, employee: $employee) {
      id
      firstName
      lastName
      email
      reviews {
        id
        rate
        comment
      }
    }
  }
`;

export const DELETE_EMPLOYEE = gql`
  mutation DeleteEmployee($id: ID!) {
    deleteEmployee(id: $id)
  }
`;