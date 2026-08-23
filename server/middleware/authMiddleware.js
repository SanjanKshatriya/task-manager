const jwt = require("jsonwebtoken");


function authMiddleware(req, res, next) {

  try {

    // GET AUTHORIZATION HEADER

    const authHeader =
      req.headers.authorization;


    if (!authHeader) {

      return res.status(401).json({
        message:
          "Authentication required"
      });

    }


    // EXPECTED FORMAT:
    //
    // Authorization: Bearer TOKEN

    const parts =
      authHeader.split(" ");


    if (
      parts.length !== 2 ||
      parts[0] !== "Bearer"
    ) {

      return res.status(401).json({
        message:
          "Invalid authorization format"
      });

    }


    const token =
      parts[1];


    // VERIFY TOKEN

    const decoded =
      jwt.verify(
        token,
        process.env.JWT_SECRET
      );


    // STORE USER ID

    req.userId =
      decoded.userId;


    // CONTINUE REQUEST

    next();

  } catch (error) {

    console.error(
      "AUTH ERROR:",
      error.message
    );

    return res.status(401).json({
      message:
        "Invalid or expired token"
    });

  }

}


module.exports =
  authMiddleware;