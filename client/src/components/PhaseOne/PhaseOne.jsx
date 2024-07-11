import { useEffect, useState } from "react";
import API from "../../API/API.mjs";
import { Button, Form, Table } from "react-bootstrap";
import PropTypes from "prop-types";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);
export const PhaseOne = (props) => {
  const [proposals, setProposals] = useState();
  const [estimatedCost, setEstimatedCost] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [proposalId, setProposalId] = useState();

  useEffect(() => {
    API.fetchUserProposals().then((proposals) => {
      setProposals(proposals);
    });
  }, []);

  const clearStates = () => {
    setEstimatedCost("");
    setDescription("");
    setError("");
  };

  const addProposal = (e) => {
    e.preventDefault();
    if (
      estimatedCost &&
      description &&
      estimatedCost <= props.phase.budget_amount
    ) {
      if (!editMode) {
        API.createProposal(estimatedCost, description).then(() => {
          API.fetchUserProposals().then((proposals) => {
            setProposals(proposals);
          });
        });
      } else {
        API.updateProposal(proposalId, estimatedCost, description).then(() => {
          API.fetchUserProposals().then((proposals) => {
            setProposals(proposals);
            setEditMode(false);
          });
        });
      }
      clearStates();
    } else if (estimatedCost > props?.phase?.budget_amount) {
      setError("Please make sure the estimated cost is less than the budget");
    } else if (!estimatedCost || !description) {
      setError("Please make sure to fill all the fields");
    }
  };
  const onDelete = (id) => {
    API.removeProposal(id).then(() => {
      API.fetchUserProposals().then((proposals) => {
        setProposals(proposals);
      });
    });
  };
  const onEditClick = (proposal) => {
    setEditMode(true);
    setProposalId(proposal.id);
    setEstimatedCost(proposal.proposal_cost);
    setDescription(proposal.proposal_description);
  };
  const handleCancel = () => {
    setEditMode(false);
    clearStates();
  };
  const formatDateWithDayjs = (dateString) => {
    let date = dayjs.utc(dateString); // Parse the date string with dayjs in UTC
    date = date.add(2, "hour"); // Adjust the time by 2 hours
    return date.format("YYYY-MM-DD HH:mm:ss"); // Format the date
  };
  return (
    <div className="d-flex justify-content-center align-items-center">
      <div>
        <div>
          <h1>Phase One: Proposal Submission</h1>

          <h2>Budget Overview</h2>
          <p>
            The current budget allocated for this phase is{" "}
            <strong style={{ color: "blue", fontSize: "28px" }}>
              {props?.phase?.budget_amount} Euros
            </strong>
            . Plan your proposals within this budget to ensure they align with
            our financial resources.
          </p>

          <h2>Your Proposals</h2>
          <p>
            Below, you can find the proposals you{"'"}ve submitted or proceed to
            add new ones. Engage your creativity and strategic thinking to
            propose impactful projects.
          </p>
        </div>
        <Table variant="primary">
          <thead>
            <tr>
              <th>#</th>
              <th>Amount</th>
              <th>Description</th>
              <th>Created at</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {proposals &&
              proposals.map((proposal, index) => (
                <tr key={proposal.id}>
                  <td>{index + 1}</td>
                  <td>{proposal.proposal_cost}</td>
                  <td>{proposal.proposal_description}</td>
                  <td>{formatDateWithDayjs(proposal.created_at)}</td>
                  <td>
                    <Button
                      variant="link"
                      onClick={() => onDelete(proposal.id)}
                    >
                      <i
                        className="bi bi-trash-fill"
                        style={{ color: "red" }}
                      ></i>
                    </Button>
                    <Button
                      variant="link"
                      onClick={() => onEditClick(proposal)}
                    >
                      <i className="bi bi-pencil-fill"></i>
                    </Button>
                  </td>
                </tr>
              ))}
            {proposals && proposals.length === 0 && (
              <tr>
                <td>No proposals</td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
              </tr>
            )}
          </tbody>
        </Table>
        {proposals && (proposals.length < 3 || editMode) && (
          <Form onSubmit={addProposal} className="mt-4">
            <Form.Group>
              <Form.Label>Estimated Cost</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter estimated cost"
                value={estimatedCost}
                onChange={(e) => setEstimatedCost(e.target.value)}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>
            <p className="text-danger">{error}</p>
            {editMode ? (
              <div className="mt-4">
                <Button variant="primary" type="submit">
                  <i className="bi bi-pencil-square mr-2"></i> Edit
                </Button>
                <Button
                  variant="outline-danger"
                  onClick={(e) => handleCancel(e.target.value)}
                  className="mx-4"
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <div>
                <Button variant="success" type="submit" className="mt-4">
                  <i className="bi bi-plus-lg mr-2"></i>Add Proposal
                </Button>
              </div>
            )}
          </Form>
        )}
        {props.user && props.user.role === "admin" && (
          <div className="mt-4 d-flex justify-content-end">
            <Button onClick={() => props.changePhase()}>next Phase</Button>
          </div>
        )}
      </div>
    </div>
  );
};

PhaseOne.propTypes = {
  user: PropTypes.object,
  changePhase: PropTypes.func.isRequired,
  phase: PropTypes.object,
};
