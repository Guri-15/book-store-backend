import {
  registerUser,
  loginUser,
  verifyEmail,
  forgotPassword,
  resetPassword,
} from '../services/authService.js';

// Register
export const register = async (req, res) => {
  try {
    const user = await registerUser(req.body);
    
    // Log verification email (since we can't send real emails)
    console.log(`📧 Verification Email for ${user.email}:`);
    console.log(`Click to verify: http://localhost:3000/verify-email/${user.verificationToken}`);
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully. Check console for verification link.',
      data: user,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await loginUser(email, password);
    
    res.json({
      success: true,
      message: 'Login successful',
      data: user,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Verify Email
export const verifyEmailController = async (req, res) => {
  try {
    const { token } = req.params;
    const result = await verifyEmail(token);
    
    res.json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Forgot Password
export const forgotPasswordController = async (req, res) => {
  try {
    const { email } = req.body;
    const result = await forgotPassword(email);
    
    // Log reset email (since we can't send real emails)
    console.log(`🔐 Password Reset Email for ${email}:`);
    console.log(`Reset link: http://localhost:3000/reset-password/${result.resetToken}`);
    
    res.json({
      success: true,
      message: 'Password reset link sent. Check console for reset link.',
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Reset Password
export const resetPasswordController = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;
    const result = await resetPassword(token, password);
    
    res.json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};