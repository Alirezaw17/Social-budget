import db from "../db/db.mjs";

const getCurrentPhase = async () => {
  try {
    const sql = "SELECT * FROM app_phases";
    const row = await new Promise((resolve, reject) => {
      db.get(sql, [], (err, row) => {
        if (err) {
          reject(err);
        } else resolve(row || { phase_id: 0 });
      });
    });
    return row;
  } catch (error) {
    throw new Error(error);
  }
};

const changePhase = async (currentUser) => {
  if (currentUser.role !== "admin")
    throw new Promise.reject("User is not an admin");
  try {
    const updateSql = "UPDATE app_phases SET phase_id = phase_id + 1";
    return new Promise((resolve, reject) => {
      db.run(updateSql, [], async (err) => {
        if (err) {
          reject(err);
        } else {
          try {
            const updatedPhase = await getCurrentPhase();
            resolve(updatedPhase);
          } catch (error) {
            reject(error);
          }
        }
      });
    });
  } catch (error) {
    throw new Error(error);
  }
};

const setBudget = async (currentUser, amount) => {
  if (currentUser.role !== "admin")
    throw new Promise.reject("User is not an admin");
  try {
    const insertSql =
      "INSERT INTO app_phases (phase_id, user_id, budget_amount) VALUES (1, ?, ?)";
    await new Promise((resolve, reject) => {
      db.run(insertSql, [currentUser.id, amount], function (err) {
        if (err) reject(err);
        else resolve();
      });
    });
  } catch (error) {
    throw new Error(error);
  }
};

const fetchUserProposals = async (currentUser) => {
  if (!currentUser) throw new Promise.reject("User is not logged in");
  try {
    const sql = "SELECT * FROM app_proposals WHERE submitter_id = ?";
    const rows = await new Promise((resolve, reject) => {
      db.all(sql, [currentUser.id], (err, rows) => {
        if (err) reject(err);
        else resolve(rows || []);
      });
    });
    return rows;
  } catch (error) {
    throw new Error(error);
  }
};

const fetchAllProposals = async (user) => {
  let currentBudget = 0;
  let approvedProposals = [];
  let nonApprovedProposals = [];

  return new Promise((resolve, reject) => {
    // Fetch the latest budget
    const budgetSql =
      "SELECT budget_amount FROM app_phases ORDER BY id DESC LIMIT 1";
    db.get(budgetSql, [], (err, budgetRow) => {
      if (err) {
        reject(err);
      } else {
        const totalBudget = budgetRow ? budgetRow.budget_amount : 0;

        if (totalBudget === 0) {
          resolve({
            approvedProposals: [],
            nonApprovedProposals: [],
          });
          return;
        }

        // Fetch proposals within the budget
        const proposalsSql = `
          SELECT 
            p.id, 
            p.proposal_description, 
            p.proposal_cost, 
            p.submitter_id,
            COALESCE((SELECT SUM(v.score) FROM app_scores v WHERE v.project_id = p.id), 0) AS total_score
          FROM 
            app_proposals p
          WHERE 
            p.proposal_cost <= ?
          ORDER BY 
            total_score DESC, 
            p.proposal_cost ASC
        `;
        db.all(proposalsSql, [totalBudget], (err, proposals) => {
          if (err) {
            reject(err);
          } else {
            // Fetch user details for each proposal
            const fetchUserDetailsPromises = proposals.map((proposal) => {
              return new Promise((resolve, reject) => {
                const userSql =
                  "SELECT username, email FROM users WHERE id = ?";
                db.get(userSql, [proposal.submitter_id], (err, userRow) => {
                  if (err) {
                    reject(
                      new Error("Error fetching user details: " + err.message)
                    );
                  } else {
                    proposal.submitter_username = userRow?.username || null;
                    proposal.submitter_email = userRow?.email || null;
                    resolve(proposal);
                  }
                });
              });
            });

            // Process all fetched proposals
            Promise.all(fetchUserDetailsPromises)
              .then((proposalsWithUserDetails) => {
                proposalsWithUserDetails.forEach((proposal) => {
                  if (currentBudget + proposal.proposal_cost <= totalBudget) {
                    approvedProposals.push(proposal);
                    currentBudget += proposal.proposal_cost;
                  } else {
                    nonApprovedProposals.push({
                      id: proposal.id,
                      proposal_description: proposal.proposal_description,
                      proposal_cost: proposal.proposal_cost,
                      total_score: proposal.total_score,
                    });
                  }
                });

                // Return based on whether a user is provided
                if (user) {
                  resolve({
                    approvedProposals,
                    nonApprovedProposals,
                  });
                } else {
                  resolve({
                    approvedProposals,
                  });
                }
              })
              .catch((error) => reject(error));
          }
        });
      }
    });
  });
};

const fetchUserPreferenceProposals = async (currentUser) => {
  if (!currentUser) throw new Promise.reject("User is not logged in");
  try {
    const sql = "SELECT * FROM app_proposals";
    const proposals = await new Promise((resolve, reject) => {
      db.all(sql, [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows || []);
      });
    });

    const scorePromises = proposals.map(async (proposal) => {
      const scoresSql =
        "SELECT * FROM app_scores WHERE project_id = ? AND scorer_id = ?";
      const score = await new Promise((resolve, reject) => {
        db.get(scoresSql, [proposal.id, currentUser.id], (err, row) => {
          if (err) reject(err);
          else resolve(row ? row.score : 0);
        });
      });
      proposal.score = score;
      return proposal;
    });

    return await Promise.all(scorePromises);
  } catch (error) {
    throw new Error(error);
  }
};

const createProposal = async (currentUser, estimatedCost, description) => {
  if (!currentUser) throw new Promise.reject("User is not logged in");
  try {
    const sql =
      "INSERT INTO app_proposals (submitter_id, proposal_cost, proposal_description, created_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)";
    const result = await new Promise((resolve, reject) => {
      db.run(sql, [currentUser.id, estimatedCost, description], function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID });
      });
    });
    return result;
  } catch (error) {
    throw new Error(error);
  }
};

const removeProposal = async (currentUser, id) => {
  if (!currentUser) throw new Promise.reject("User is not logged in");
  try {
    const sql = "DELETE FROM app_proposals WHERE id = ? AND submitter_id = ?";
    await new Promise((resolve, reject) => {
      db.run(sql, [id, currentUser.id], function (err) {
        if (err) reject(err);
        else resolve();
      });
    });
  } catch (error) {
    throw new Error(error);
  }
};

const updateProposal = async (currentUser, id, estimatedCost, description) => {
  if (!currentUser) throw new Promise.reject("User is not logged in");
  try {
    const sql =
      "UPDATE app_proposals SET proposal_cost = ?, proposal_description = ? WHERE id = ? AND submitter_id = ?";
    await new Promise((resolve, reject) => {
      db.run(
        sql,
        [estimatedCost, description, id, currentUser.id],
        function (err) {
          if (err) reject(err);
          else resolve();
        }
      );
    });
  } catch (error) {
    throw new Error(error);
  }
};

/**
 * scoring Management Functions
 */
const submitscorePreference = async (currentUser, id, score) => {
  if (!currentUser) throw new Promise.reject("User is not logged in");
  try {
    if (score != 0) {
      const checkscoreSql =
        "SELECT * FROM app_scores WHERE scorer_id = ? AND project_id = ?";
      const existingscore = await new Promise((resolve, reject) => {
        db.get(checkscoreSql, [currentUser.id, id], (err, row) => {
          if (err) reject(err);
          else resolve(row);
        });
      });

      if (existingscore) {
        const updatescoreSql =
          "UPDATE app_scores SET score = ? WHERE scorer_id = ? AND project_id = ?";
        await new Promise((resolve, reject) => {
          db.run(updatescoreSql, [score, currentUser.id, id], function (err) {
            if (err) reject(err);
            else resolve();
          });
        });
      } else {
        const insertscoreSql =
          "INSERT INTO app_scores (scorer_id, project_id, score) VALUES (?, ?, ?)";
        await new Promise((resolve, reject) => {
          db.run(insertscoreSql, [currentUser.id, id, score], function (err) {
            if (err) reject(err);
            else resolve();
          });
        });
      }
    } else {
      const deletescoreSql =
        "DELETE FROM app_scores WHERE scorer_id = ? AND project_id = ?";
      await new Promise((resolve, reject) => {
        db.run(deletescoreSql, [currentUser.id, id], function (err) {
          if (err) reject(err);
          else
            resolve({ id: this.lastID, status: "score deleted successfully" });
        });
      });
    }
  } catch (error) {
    throw new Error(error);
  }
};

const resetscoringProcess = async (currentUser) => {
  if (currentUser.role !== "admin")
    throw new Promise.reject("User is not an admin");
  try {
    const deletescoresSql = "DELETE FROM app_scores";
    await new Promise((resolve, reject) => {
      db.run(deletescoresSql, [], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    const deleteProposalsSql = "DELETE FROM app_proposals";
    await new Promise((resolve, reject) => {
      db.run(deleteProposalsSql, [], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    const deletePhasesSql = "DELETE FROM app_phases";
    await new Promise((resolve, reject) => {
      db.run(deletePhasesSql, [], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  } catch (error) {
    throw new Error(error);
  }
};

export default {
  getCurrentPhase,
  changePhase,
  setBudget,
  fetchUserProposals,
  fetchAllProposals,
  fetchUserPreferenceProposals,
  createProposal,
  removeProposal,
  updateProposal,
  submitscorePreference,
  resetscoringProcess,
};
