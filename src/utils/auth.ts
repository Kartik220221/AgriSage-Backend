import bcrypt from "bcrypt";
import { redis } from "../redis/db";
import { UnauthorizedAcessError, ValidationError } from "../error/MyError";

export const verifyPassword = async (
  hashedPassword: string,
  password: string,
  email: string
) => {
  try {
    const isValid = await bcrypt.compare(password, hashedPassword);
    if (!isValid) {
      const attempts = Number(await redis.get(`${email}-login`)) + 1 || 1;
      if (attempts > 3)
        throw new UnauthorizedAcessError(
          "incorrect password limit reach please try again later"
        );
      throw new ValidationError(
        `incorrect password ${3 - attempts} attempts remaining`
      );
    }
  } catch (error) {
    throw error;
  }
};
