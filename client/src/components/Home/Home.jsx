import { useEffect, useState } from "react";
import API from "../../API/API.mjs";
import Table from "react-bootstrap/Table";

export const Home = () => {
  const [phase, setPhase] = useState(null);
  const [proposals, setApprovedProposals] = useState();
  useEffect(() => {
    API.fetchCurrentPhase().then((phase) => {
      setPhase(phase.phase_id);
      if (phase.phase_id === 3) {
        API.fetchAllProposals().then((proposals) => {
          setApprovedProposals(proposals.approvedProposals);
        });
      }
    });
  }, []);
  return (
    <div className="p-4">
      {phase === 3 ? (
        <div>
          <h1>Phase Three</h1>
          <h2>Proposals</h2>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th scope="col">User</th>
                <th scope="col">Estimated Cost</th>
                <th scope="col">Total Score</th>
                <th scope="col">Description</th>
              </tr>
            </thead>
            <tbody>
              {proposals &&
                proposals.map((proposal, index) => (
                  <tr key={index}>
                    <td>{proposal.submitter_username}</td>
                    <td>{proposal.proposal_cost}</td>
                    <td>{proposal.total_score}</td>
                    <td>{proposal.proposal_description}</td>
                  </tr>
                ))}
            </tbody>
          </Table>
        </div>
      ) : (
        <div
          className="text-center w-100 d-flex align-items-center justify-content-center"
          style={{ height: "600px" }}
        >
          <div>
            <h2>Welcome to Phase {phase}</h2>
            <p>
              We are thrilled to welcome you to Phase {phase} of our journey.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
