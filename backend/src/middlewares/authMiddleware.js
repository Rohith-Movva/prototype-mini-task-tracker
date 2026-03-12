// backend/src/middlewares/authMiddleware.js
const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
    // 1. Look for the "Authorization" header in the incoming request
    const authHeader = req.headers['authorization'];
    
    // 2. The standard format is "Bearer <token>", so we split the string to get just the token
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        // 401 Unauthorized: The user didn't even bring an ID to the club
        return res.status(401).json({ message: "Access denied. No token provided." });
    }

    try {
        // 3. Verify the token using our secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 4. Attach the decoded user data (userId, email) to the request object!
        req.user = decoded; 
        
        // 5. Let the user pass to the next function (the Controller)
        next(); 
    } catch (error) {
        // 403 Forbidden: They brought an ID, but it's fake or expired
        res.status(403).json({ message: "Invalid or expired token." });
    }
};

module.exports = authenticateToken;