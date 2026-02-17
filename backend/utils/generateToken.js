import jwt from 'jsonwebtoken';

const generateToken = (res, userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });

    // Set JWT as HTTP-Only cookie
    //   res.cookie('jwt', token, {
    //     httpOnly: true,
    //     secure: process.env.NODE_ENV !== 'development',
    //     sameSite: 'strict',
    //     maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    //   });

    // For simplicity initially, we might just return the token, but cookie is better. 
    // Let's return it allows local storage usage if user prefers, 
    // but let's stick to returning it in JSON for MERN tutorial simplicity often used.
    // Actually, let's just return it.
    return token;
};

export default generateToken;
