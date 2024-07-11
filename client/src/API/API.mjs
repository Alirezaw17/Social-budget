import axios from "axios";

const baseURL = "http://localhost:3001/api";

const axiosInstance = axios.create({
  baseURL,
  withCredentials: true,
});

// Authentication API
const authenticateUser = async (username, password) => {
  const response = await axiosInstance.post("/auth/login", {
    username,
    password,
  });
  return response.data;
};

const signOut = async () => {
  await axiosInstance.delete("/auth/logout");
};

const fetchUserSession = async () => {
  const response = await axiosInstance.get("/auth/session");
  return response.data;
};

// Phase Management API
const fetchCurrentPhase = async () => {
  const response = await axiosInstance.get("/currentPhase");
  return response.data;
};

const progressToNextPhase = async () => {
  const response = await axiosInstance.patch("/changePhase");
  return response.data;
};

// Budget Management API
const setBudget = async (amount) => {
  const response = await axiosInstance.post("/adminSetBudgets", { amount });
  return response.data;
};

// Proposal Management API
const fetchUserProposals = async () => {
  const response = await axiosInstance.get("/userProposals");
  return response.data;
};

const fetchAllProposals = async () => {
  const response = await axiosInstance.get("/allProposals");
  return response.data;
};

const fetchPreferredProposals = async () => {
  const response = await axiosInstance.get("/proposals/userPreferences");
  return response.data;
};

const createProposal = async (estimatedCost, description) => {
  const response = await axiosInstance.post("/proposals", {
    estimated_cost: estimatedCost,
    description: description,
  });
  return response.data;
};

const removeProposal = async (id) => {
  await axiosInstance.delete(`/proposals/${id}`);
};

const updateProposal = async (id, estimatedCost, description) => {
  const response = await axiosInstance.patch(`/proposals/${id}`, {
    estimated_cost: estimatedCost,
    description: description,
  });
  return response.data;
};

const submitProposalScore = async (proposal_id, score) => {
  const response = await axiosInstance.post(`/proposals/${proposal_id}/score`, {
    score,
  });
  return response.data;
};

// Admin Control API
const resetScoringProcess = async () => {
  await axiosInstance.post("/admin/resetProcess");
};

const API = {
  authenticateUser,
  signOut,
  fetchUserSession,
  fetchCurrentPhase,
  progressToNextPhase,
  setBudget,
  fetchUserProposals,
  fetchAllProposals,
  fetchPreferredProposals,
  createProposal,
  removeProposal,
  updateProposal,
  submitProposalScore,
  resetScoringProcess,
};

export default API;
