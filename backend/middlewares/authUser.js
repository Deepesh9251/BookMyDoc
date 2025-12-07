import jwt from "jsonwebtoken";

// user authentication middleware
const authUser = async (req, res, next) => {
	try {
		const { token } = req.headers;
		if (!token) {
			return res.json({
				success: false,
				message: "Not Authorized Login Again",
			});
		}
		const token_decode = jwt.verify(token, process.env.JWT_SECRET);
		req.userId = token_decode._id;
        // console.log("Authenticated user with ID: ", req.userId, token_decode);
		next();
	} catch (error) {
		console.log(error);
		res.status(401).json({ success: false, message: error.message });
	}
};

export default authUser;
