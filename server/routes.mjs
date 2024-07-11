import express from "express";
import passport from "./passport/passport.mjs";
import dao from "./dao/dao.mjs";

const router = express.Router();

// Authentication Routes
router.post("/auth/login", function (req, res, next) {
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return next(err);
    }

    if (!user) {
      return res.status(401).json({ error: info });
    }

    req.login(user, (err) => {
      if (err) {
        return next(err);
      }

      return res.json(req.user);
    });
  })(req, res, next);
});

router.get("/auth/session", (req, res) => {
  if (req.isAuthenticated()) {
    res.status(200).json(req.user);
  } else {
    res.status(401).json({ error: "Not authenticated" });
  }
});

router.delete("/auth/logout", (req, res) => {
  req.logout(() => {
    res.status(200).json({});
  });
});

// Phase Management Routes
router.get("/currentPhase", async (req, res) => {
  try {
    const phase = await dao.getCurrentPhase();
    res.json(phase);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

router.patch("/changePhase", async (req, res) => {
  try {
    const phase = await dao.changePhase(req.user);
    res.json(phase);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

// Budget Management Routes
router.post("/adminSetBudgets", async (req, res) => {
  try {
    const budget = await dao.setBudget(req.user, req.body.amount);
    res.json(budget);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});
// Proposal Management Routes
router.get("/userProposals", async (req, res) => {
  try {
    const proposals = await dao.fetchUserProposals(req.user);
    res.json(proposals);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

router.get("/allProposals", async (req, res) => {
  try {
    const proposals = await dao.fetchAllProposals(req.user);
    res.json(proposals);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

router.get("/proposals/userPreferences", async (req, res) => {
  try {
    const proposals = await dao.fetchUserPreferenceProposals(req.user);
    res.json(proposals);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

router.post("/proposals", async (req, res) => {
  try {
    const proposal = await dao.createProposal(
      req.user,
      req.body.estimated_cost,
      req.body.description
    );
    res.json(proposal);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

router.delete("/proposals/:id", async (req, res) => {
  try {
    await dao.removeProposal(req.user, req.params.id);
    res.json({});
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

router.patch("/proposals/:id", async (req, res) => {
  try {
    await dao.updateProposal(
      req.user,
      req.params.id,
      req.body.estimated_cost,
      req.body.description
    );
    res.json({});
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

router.post("/proposals/:id/score", async (req, res) => {
  try {
    await dao.submitscorePreference(req.user, req.params.id, req.body.score);
    res.json({});
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

// Admin Route to Reset scoring Process
router.post("/admin/resetProcess", async (req, res) => {
  try {
    await dao.resetscoringProcess(req.user);
    res.json({});
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

export default router;
