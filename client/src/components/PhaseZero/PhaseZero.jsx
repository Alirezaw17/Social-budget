import { Form, Button } from "react-bootstrap";
import API from "../../API/API.mjs";
import { useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

export const PhaseZero = (props) => {
  const navigate = useNavigate();
  const [budget, setBudget] = useState("");
  const defineBudget = (e) => {
    e.preventDefault();
    if (budget > 0) {
      API.setBudget(budget).then(() => {
        props.phaseCheck();
        navigate("/phase-1");
      });
    }
  };
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "500px" }}
    >
      <div>
        <h1>Phase Zero: Budget Definition</h1>

        {props.user && props.user.role === "admin" && (
          <div>
            <h2>Set the Budget for the Upcoming Phase</h2>
            <p>
              As an admin, you have the privilege to define the financial scope
              for the next project phase. Please allocate the budget carefully
              to ensure smooth project execution.
            </p>
            <div className="d-flex justify-content-center mt-4">
              <Form
                onSubmit={defineBudget}
                style={{
                  width: " 500px",
                  border: "1px solid blue",
                  borderRadius: "16px",
                  padding: "20px",
                }}
              >
                <Form.Group>
                  <Form.Label>Budget Amount (in Euros)</Form.Label>
                  <div className="d-flex">
                    <Form.Control
                      type="number"
                      placeholder="Enter the budget amount"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      style={{
                        borderRight: "0",
                        borderTopRightRadius: "0",
                        borderBottomRightRadius: "0",
                      }}
                    />
                    <i
                      className="bi bi-currency-euro"
                      style={{
                        fontSize: "24px",
                        border: "1px solid #dee2e6",
                        borderLeft: "0",
                        borderRadius: "0.375rem",
                        borderTopLeftRadius: "0",
                        borderBottomLeftRadius: "0",
                      }}
                    ></i>
                  </div>
                </Form.Group>
                <Button variant="primary" type="submit" className="mt-4">
                  Confirm Budget
                </Button>
              </Form>
            </div>
          </div>
        )}

        {props.user && props.user.role === "member" && (
          <div>
            <h2>Awaiting Budget Allocation</h2>
            <p>
              Our admin team is working on defining the budget for the next
              phase. Please stay tuned for updates.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

PhaseZero.propTypes = {
  user: PropTypes.oneOfType([PropTypes.object, PropTypes.oneOf([null])]),
  phaseCheck: PropTypes.func.isRequired,
};
