import jwt from "jsonwebtoken";

const generateToken = (userId: any, res: any) => {
  const secret = process.env.JWT_SECRET as string;

  const token = jwt.sign(
    { id: userId },
    secret,
    {
      expiresIn: "1d",
    }
  );

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
        maxAge:(1000*60*60*24)*1

  });

  return token;
};

export default generateToken;