import { checkSchema, validationResult } from "express-validator";

export const validateRegister = [
    checkSchema({
        name: {
            in: ["body"],
            trim: true,
            notEmpty: {
                errorMessage: "Name is required",
                bail:true
            },
            isLength: {
                options: { min: 3, max: 30 },
                errorMessage: "Name must be between 3 and 30 characters",
                bail:true
            },
            matches: {
                options: /^[a-zA-Z\s]+$/,
                errorMessage: "Name can only contain letters and spaces"
            }
        },

        email: {
            in: ["body"],
            trim: true,
            notEmpty: {
                errorMessage: "Email is required",
                bail:true
            },
            isEmail: {
                errorMessage: "Enter a valid email address",
                bail:true
            },
            normalizeEmail: true
        },

        password: {
            in: ["body"],
            notEmpty: {
                errorMessage: "Password is required",
                bail:true
            },
            trim:true,
            isLength: {
                options: { min: 8 },
                errorMessage: "Password must contain at least 8 characters",
                bail:true
            },
            custom: {
                options: (value) =>
                    typeof value === "string" && value.trim().length > 0,
                errorMessage: "Password cannot contain only spaces"
            }
        }
    }),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }
];

export const validateLogin = [
    checkSchema({
        email: {
            in: ["body"],
            trim: true,
            notEmpty: {
                errorMessage: "Email is required",
                bail:true
            },
            isEmail: {
                errorMessage: "Enter a valid email address",
                bail:true
            },
            normalizeEmail: true
        },

        password: {
            in: ["body"],
            notEmpty: {
                errorMessage: "Password is required",
                bail:true
            },
            trim:true,
            isLength: {
                options: { min: 8 },
                errorMessage: "Password must contain at least 8 characters",
                bail:true
            },
            custom: {
                options: (value) =>
                    typeof value === "string" && value.trim().length > 0,
                errorMessage: "Password cannot contain only spaces"
            }
        }
    }),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }
];