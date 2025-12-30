import { User } from '../models/User.js';
import Joi from 'joi';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt.js';

const signupSchema = Joi.object({
  name: Joi.string().min(2).max(60).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

export const signup = async (req, res) => {
  const { error, value } = signupSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });
  const { name, email, password } = value;
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Email already registered' });
  const user = await User.create({ name, email, password });
  const payload = { id: user._id, role: user.role };
  const access = signAccessToken(payload);
  const refresh = signRefreshToken(payload);
  res.cookie('refresh_token', refresh, { httpOnly: true, sameSite: 'lax', secure: false, maxAge: 7 * 24 * 60 * 60 * 1000 });
  res.json({ accessToken: access, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};

export const login = async (req, res) => {
  const { error, value } = loginSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });
  const { email, password } = value;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await user.comparePassword(password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const payload = { id: user._id, role: user.role };
  const access = signAccessToken(payload);
  const refresh = signRefreshToken(payload);
  res.cookie('refresh_token', refresh, { httpOnly: true, sameSite: 'lax', secure: false, maxAge: 7 * 24 * 60 * 60 * 1000 });
  res.json({ accessToken: access, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};

export const refresh = async (req, res) => {
  const token = req.cookies?.refresh_token;
  if (!token) return res.status(401).json({ message: 'No refresh token' });
  try {
    const payload = verifyRefreshToken(token);
    const access = signAccessToken({ id: payload.id, role: payload.role });
    res.json({ accessToken: access });
  } catch (e) {
    return res.status(401).json({ message: 'Invalid refresh token' });
  }
};

export const logout = async (req, res) => {
  res.clearCookie('refresh_token');
  res.json({ message: 'Logged out' });
};
