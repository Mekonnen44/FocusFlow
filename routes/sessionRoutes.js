const express = require('express');
const router = express.Router();
const Session = require('../models/Session');

// Start a new session
router.post('/start', async (req, res) => {
  const { userId, duration } = req.body;
  try {
    const session = new Session({ userId, duration, distractions: 0 });
    await session.save();
    res.status(201).send({ session });
  } catch (error) {
    res.status(400).send({ error: 'Unable to start session' });
  }
});

// Stop a session
router.post('/stop/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const session = await Session.findById(id);
    if(!session) return res.status(404).send({ error: 'Session not found' });
    session.duration = req.body.duration;
    await session.save();
    res.status(200).send({ session });
  } catch (error) {
    res.status(400).send({ error: 'Unable to stop session' });
  }
});

// Log distractions
router.post('/log/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const session = await Session.findById(id);
    if(!session) return res.status(404).send({ error: 'Session not found' });
    session.distractions += 1;
    await session.save();
    res.status(200).send({ session });
  } catch (error) {
    res.status(400).send({ error: 'Unable to log distraction' });
  }
});

module.exports = router;