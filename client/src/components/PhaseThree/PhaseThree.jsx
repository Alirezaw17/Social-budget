import { useEffect, useState } from "react";
import API from "../../API/API.mjs";
import PropTypes from "prop-types";
import { Table } from "react-bootstrap";

export const PhaseThree = (props) => {
  const [approvedProposals, setApprovedProposals] = useState();
  const [unapprovedProposals, setUnapprovedProposals] = useState();
  useEffect(() => {
    API.fetchAllProposals().then((proposals) => {
      setApprovedProposals(proposals.approvedProposals);
      setUnapprovedProposals(proposals.nonApprovedProposals);
    });
  }, []);
  const handleRestart = () => {
    API.resetScoringProcess().then(() => {
      props.phaseCheck();
    });
  };
  return (
    <div className="p-4">
      <h1>Phase Three</h1>
      <h2>Budget : {props?.phase?.budget_amount}</h2>
      <h2>Approved Proposals</h2>
      <Table striped bordered hover className="text-center">
        <thead>
          <tr>
            <th scope="col">User</th>
            <th scope="col">Estimated Cost</th>
            <th scope="col">Total Score</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {approvedProposals &&
            approvedProposals.map((proposal) => (
              <tr key={proposal.id}>
                <td>{proposal.submitter_username}</td>
                <td>{proposal.proposal_cost}</td>
                <td>{proposal.total_score}</td>
                <td>{proposal.proposal_description}</td>
              </tr>
            ))}
        </tbody>
      </Table>

      {props.user && unapprovedProposals && unapprovedProposals.length > 0 && (
        <div>
          <h2>Unapproved Proposals</h2>
          <Table striped bordered hover className="text-center">
            <thead>
              <tr>
                <th scope="col">Estimated Cost</th>
                <th scope="col">Total Score</th>
                <th scope="col">Description</th>
              </tr>
            </thead>
            <tbody>
              {unapprovedProposals.map((proposal) => (
                <tr key={proposal.id}>
                  <td>{proposal.proposal_cost}</td>
                  <td>{proposal.total_score}</td>
                  <td>{proposal.proposal_description}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}

      {props.user && props.user.role === "admin" && (
        <button className="btn btn-primary" onClick={() => handleRestart()}>
          Go Back To Phase 0
        </button>
      )}
    </div>
  );
};
PhaseThree.propTypes = {
  user: PropTypes.object,
  phaseCheck: PropTypes.func,
  phase: PropTypes.object,
};
