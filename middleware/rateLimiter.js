import ratelimit from "../config/upstash.js"

const ratelimiter = async (req, res, next) => {
    try {
        const { success } = await ratelimit.limit("my-rate-limit")
        
        if (!success) {
            return res.status(429).json({
                message: "To many requests please Try again later."
            })
        }
       next()     
    } catch (error) {
        console.log("RateLimit Error!", error);
        next(error)
    }
} 

export default ratelimiter;