import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import {
  ADD_EMPLOYEE,
  GET_EMPLOYEES
} from "../graphql/employeeQueries";

function EmployeeForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const [reviews, setReviews] = useState([
    {
      rate: "",
      comment: ""
    }
  ]);

  const [addEmployee, { loading }] = useMutation(ADD_EMPLOYEE, {
    refetchQueries: [{ query: GET_EMPLOYEES }]
  });

  const addReview = () => {
    setReviews([
      ...reviews,
      {
        rate: "",
        comment: ""
      }
    ]);
  };

  const removeReview = (index) => {
    setReviews(
      reviews.filter((_, reviewIndex) => reviewIndex !== index)
    );
  };

  const updateReview = (index, field, value) => {
    const updatedReviews = [...reviews];

    updatedReviews[index][field] = value;

    setReviews(updatedReviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addEmployee({
        variables: {
          employee: {
            firstName,
            lastName,
            email,
            reviews: reviews.map((review) => ({
              rate: Number(review.rate),
              comment: review.comment
            }))
          }
        }
      });

      setFirstName("");
      setLastName("");
      setEmail("");

      setReviews([
        {
          rate: "",
          comment: ""
        }
      ]);

      alert("Employee added successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to add employee");
    }
  };

  return (
    <div>
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>

        <div>
          <label>First Name</label>

          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Last Name</label>

          <input
            type="text"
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

        <hr />

        <h3>Reviews</h3>

        {reviews.map((review, index) => (
          <div key={index}>

            <div>
              <label>Rating</label>

              <input
                type="number"
                min="1"
                max="10"
                value={review.rate}
                onChange={(e) =>
                  updateReview(
                    index,
                    "rate",
                    e.target.value
                  )
                }
                required
              />
            </div>

            <div>
              <label>Comment</label>

              <input
                type="text"
                value={review.comment}
                onChange={(e) =>
                  updateReview(
                    index,
                    "comment",
                    e.target.value
                  )
                }
                required
              />
            </div>

            {reviews.length > 1 && (
              <button
                type="button"
                onClick={() => removeReview(index)}
              >
                Remove Review
              </button>
            )}

            <hr />
          </div>
        ))}

        <button
          type="button"
          onClick={addReview}
        >
          + Add Review
        </button>

        <br />
        <br />

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Employee"}
        </button>

      </form>
    </div>
  );
}

export default EmployeeForm;