import bcrypt from "bcryptjs";
import { prisma } from "../config/db";
import generateToken from "../utils/generateToken";

const register = async (req: any, res: any) => {
  const body = req.body;
  const { name, email, password } = body;

  const userExists = await prisma.user.findUnique({
    where: { email: email },
  });

  if (userExists) {
    return res
      .status(400)
      .json({ error: "user already exists with this email." });
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });
  const token = generateToken(user.id, res);
  res.status(201).json({
    status: "success",
    data: {
      id: user.id,
      name: name,
      email: email,
    },
    token,
  });
};

const login = async (req: any, res: any) => {
  const body = req.body;
  const { email, password } = body;

  const user = await prisma.user.findUnique({
    where: { email: email },
  });

  if (!user) {
    return res.status(401).json({ error: "invalid email or password." });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({ error: "invalid email or password." });
  }

  const token = generateToken(user.id, res);

  res.status(201).json({
    status: "success",
    data: {
      id: user.id,
      email: email,
    },
    token,
  });
};

const logout = async (req: any, res: any) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({
    status: "success",
    message: "Logged out successfully.",
  });
};

export { register, login, logout };
