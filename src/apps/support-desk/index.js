const { Router } = require("express");

const router = Router();

router.get('/', (req, res) => {
    res.send('Support Desk!');
})

module.exports = router