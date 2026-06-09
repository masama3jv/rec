import { User } from '../models/User.js';
import { ApiError } from '../utils/apiError.js';
import { signToken } from '../utils/tokens.js';

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password, role: 'client' });
    const token = signToken(user);

    res.status(201).json({ user: user.toSafeJSON(), token });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      throw new ApiError(401, 'Credencials incorrectes');
    }

    const token = signToken(user);
    res.json({ user: user.toSafeJSON(), token });
  } catch (error) {
    next(error);
  }
}

export function logout(_req, res) {
  res.status(204).send();
}
