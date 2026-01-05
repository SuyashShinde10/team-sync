const express = require('express');
const router = express.Router();
// IMPORT inviteUser HERE so Node knows what it is
const { register, login, getTeam, inviteUser ,updateProfile} = require('../controllers/authController'); 
const { protect } = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.get('/team', protect, getTeam);

// Now this works because inviteUser is imported above
router.post('/invite', protect, inviteUser);
// Add this line
router.put('/profile', protect, updateProfile);

module.exports = router;