import bcrypt from "bcryptjs";
import { config } from "../config.js";

export const hashPassword = (password) => {
    return bcrypt.hash(password, config.bcryptRounds);
}

export const verifyPassword = (password, hash) => {
    return bcrypt.compare(password, hash)
}

// When a signin names a user that doesn't exist we still do one bcrypt compare, so the
// response shouldn't reveal whether the account exists.
let dummyHash;    // if no account exists, then no hash also exist
export async function burnPasswordCheck(plain) {
    dummyHash ??= await bcrypt.hash('not-a-real-password', config.bcryptRounds);
    await bcrypt.compare(plain, dummyHash);
}