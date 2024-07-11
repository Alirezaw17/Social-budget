import { useEffect, useState } from "react";
import API from "../../API/API.mjs";
import PropTypes from "prop-types";
import { Button, Table } from "react-bootstrap";

export const PhaseTwo = (props) => {
  const [proposals, setProposals] = useState();
  useEffect(() => {
    API.fetchPreferredProposals().then((proposals) => {
      setProposals(proposals);
    });
  }, []);
  const handlescore = (proposal_id, score, submitter_id) => {
    if (props.user.id !== submitter_id)
      API.submitProposalScore(proposal_id, score).then(() => {
        API.fetchPreferredProposals().then((proposals) => {
          setProposals(proposals);
        });
      });
  };
  const renderStars = (proposal) => {
    return [1, 2, 3].map((star, index) => (
      <i
        key={star}
        className={`bi bi-star${star <= proposal.score ? "-fill" : ""}`}
        style={{
          fontSize: "24px",
          color:
            star <= proposal.score || props.user.id !== proposal.submitter_id
              ? "#ffd700"
              : "#b9b9b9",
          cursor:
            props.user.id !== proposal.submitter_id ? "pointer" : "not-allowed",
          marginRight: "5px",
        }}
        onClick={() =>
          handlescore(proposal.id, index + 1, proposal.submitter_id)
        }
      ></i>
    ));
  };
  return (
    <div>
      <h1>Phase Two</h1>
      <Table striped bordered hover className="text-center">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Proposed Cost</th>
            <th scope="col">Details</th>
            <th scope="col">Chosen Preference</th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          {proposals &&
            proposals.map((proposal, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{proposal.proposal_cost}</td>
                <td>{proposal.proposal_description}</td>
                <td>{proposal.score}</td>
                <td>
                  <div className="d-flex justify-content-around">
                    {renderStars(proposal)}
                    <Button
                      className="btn btn-danger"
                      onClick={() => handlescore(proposal.id, 0)}
                      disabled={
                        props.user.id == proposal.submitter_id ||
                        proposal.score == 0
                      }
                    >
                      <i className="bi bi-arrow-counterclockwise"></i>
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </Table>
      {props.user && props.user.role === "admin" && (
        <div className="mt-4 d-flex justify-content-end">
          <Button onClick={() => props.changePhase()}>next Phase</Button>
        </div>
      )}
    </div>
  );
};

PhaseTwo.propTypes = {
  user: PropTypes.object,
  changePhase: PropTypes.func.isRequired,
};
