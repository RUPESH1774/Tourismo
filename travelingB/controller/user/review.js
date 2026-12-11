const reviewdetails = require('../../Models/User/reviews')

const normalizeReviews = (storedReviews) =>
    storedReviews.map(({ deatils, phonenumber, ...review }) => ({
        ...review,
        phone: review.phone || phonenumber || null,
        details: review.details || deatils || "",
    }));

exports.reviewbooking = async (req, res) => {
    try {
        const { name, email, phone, phonenumber, rating, review, details } = req.body;
        const reviewText = review || details;
        const reviewPhone = phone || phonenumber;
        const normalizedName = typeof name === "string" ? name.trim() : "";
        const normalizedEmail = typeof email === "string" ? email.trim() : "";

        if (!normalizedName || !normalizedEmail || !rating || !reviewText) {
            return res.status(400).json({ message: "Name, email, rating, and review are required." });
        }

        const numericRating = Number(rating);
        if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
            return res.status(400).json({ message: "Rating must be a whole number from 1 to 5." });
        }

        if (typeof reviewText !== "string" || reviewText.trim().length < 10 || reviewText.trim().length > 1000) {
            return res.status(400).json({ message: "Review must be between 10 and 1000 characters." });
        }

        const reviews = await reviewdetails.create({
            name: normalizedName,
            email: normalizedEmail,
            phone: reviewPhone,
            rating: numericRating,
            details: reviewText.trim(),
        });
        return res.status(201).json({
            message: "Review created successfully.",
            reviews
        })
    } catch (error) {
        console.error("Unable to create review:", error);
        return res.status(500).json({ message: "Unable to create review." });
    }
}

exports.getReviews = async (req, res) => {
    try {
        const storedReviews = await reviewdetails.find().sort({ createdAt: -1 }).lean();
        const reviews = normalizeReviews(storedReviews);
        return res.status(200).json({
            message: "Reviews retrieved successfully.",
            count: reviews.length,
            reviews,
        });
    } catch (error) {
        console.error("Unable to retrieve reviews:", error);
        return res.status(500).json({ message: "Unable to retrieve reviews." });
    }
}

exports.getPublicReviews = async (req, res) => {
    try {
        const storedReviews = await reviewdetails.find().sort({ createdAt: -1 }).lean();
        const reviews = normalizeReviews(storedReviews).map(
            ({ _id, name, rating, details, createdAt }) => ({
                _id,
                name,
                rating,
                details,
                createdAt,
            }),
        );
        return res.status(200).json({
            message: "Reviews retrieved successfully.",
            count: reviews.length,
            reviews,
        });
    } catch (error) {
        console.error("Unable to retrieve public reviews:", error);
        return res.status(500).json({ message: "Unable to retrieve reviews." });
    }
}