import express from 'express'

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    httpmethod: "GET"
  });
});

router.put("/", (req, res) => {
  res.json({
    httpmethod: "PUT"
  });
});

router.post("/", (req, res) => {
  res.json({
    httpmethod: "POST"
  });
});

router.delete("/", (req, res) => {
  res.json({
    httpmethod: "DELETE"
  });
});

export default router;