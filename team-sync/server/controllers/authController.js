const User = require('../models/User');
const Organization = require('../models/Organization');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const sendEmail = require('../utils/sendEmail');
 

// Helper function to create JWT Token
const generateToken = (id, orgId) => {
  return jwt.sign({ id, orgId }, process.env.JWT_SECRET || "suyash_secret", {
    expiresIn: '30d',
  });
};

// @desc    Register new Admin & Organization
// @route   POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password, orgName } = req.body;

    if (!name || !email || !password || !orgName) {
      return res.status(400).json({ message: 'Please add all fields' });
    }

    // 1. Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // 2. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create Organization FIRST
    // We create a temp "inviteCode" using the organization name + random number
    const inviteCode = orgName.substring(0, 3).toUpperCase() + Math.floor(1000 + Math.random() * 9000);
    
    // Note: ownerId is required in Schema, but we don't have the user yet. 
    // We will create the Org with a temporary ID, then update it.
    const organization = await Organization.create({
      name: orgName,
      inviteCode,
      ownerId: new mongoose.Types.ObjectId() // Placeholder
    });

    // 4. Create User (Linked to Org)
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      organizationId: organization._id,
      role: 'Admin'
    });

    // 5. Update Org with real Owner ID
    organization.ownerId = user._id;
    await organization.save();

    res.status(201).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      orgId: organization._id,
      token: generateToken(user._id, organization._id),
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for user email
    const user = await User.findOne({ email });

    // Check password
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        orgId: user.organizationId,
        token: generateToken(user._id, user.organizationId),
      });
    } else {
      res.status(400).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get all users in the logged-in user's Organization
// @route   GET /api/auth/team
const getTeam = async (req, res) => {
  try {
    // Find users with the same Org ID, excluding passwords
    const users = await User.find({ organizationId: req.user.organizationId })
      .select('-password')
      .sort({ createdAt: -1 });

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Invite a user to the organization
// @route   POST /api/auth/invite
const inviteUser = async (req, res) => {
  try {
    const { email, role } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Please provide an email' });
    }

    // 1. Construct the Invite Link (In real life, this leads to a Register page with code)
    const inviteLink = `http://localhost:5173/register?org=${req.user.organizationId}&email=${email}`;

    const message = `You have been invited to join an organization on Team-Sync.`;

    // 2. Send Email
    await sendEmail({
      email,
      subject: 'You are invited to join Team-Sync',
      message,
      role: role || 'Member',
      link: inviteLink
    });

    res.status(200).json({ message: `Invitation sent to ${email}` });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Email could not be sent' });
  }
};

// @desc    Update User Profile
// @route   PUT /api/auth/profile
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (user) {
      // 1. Update Name
      user.name = req.body.name || user.name;

      // 2. Update Password (only if sent)
      if (req.body.password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(req.body.password, salt);
      }

      const updatedUser = await user.save();

      // Return the updated info (excluding password)
      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        token: req.user.token, // Keep the old token
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  register,
  login,
  getTeam,
  inviteUser,
  updateProfile,
};