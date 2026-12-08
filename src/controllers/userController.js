
import { NextResponse } from "next/server";

import {
    findUserByEmail,
    createUser,
    findUserForLogin,
} from "@/models/userModel";

// POST: Register a new user
export async function registerUser(request) {
    try {
        const { username, email, password } = await request.json();

        if (!username || !email || !password) {
            return NextResponse.json(
                { error: "Please fill in all fields." },
                { status: 400 }
            );
        }

        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            return NextResponse.json(
                { error: "An account with this email already exists." },
                { status: 409 }
            );
        }

        const newUser = await createUser(username, email, password);

        return NextResponse.json(
            {
                message: "Account created successfully!",
                user: newUser,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Registration error:", error);

        return NextResponse.json(
            { error: "Something went wrong while creating the account." },
            { status: 500 }
        );
    }
}

// POST: Log in an existing user
export async function loginUser(request) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                { error: "Please enter your email and password." },
                { status: 400 }
            );
        }

        const user = await findUserForLogin(email);

        if (!user || user.password !== password) {
            return NextResponse.json(
                { error: "Invalid email or password." },
                { status: 401 }
            );
        }

        const response = NextResponse.json({
            message: "Login successful!",
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
            },
        });

        response.cookies.set("gv_logged_in", "true", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24,
        });

        // Store the ID of the logged-in user
        response.cookies.set("gv_user_id", String(user.id), {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24,
        });

        return response;
    } catch (error) {
        console.error("Login error:", error);

        return NextResponse.json(
            { error: "Something went wrong while logging in." },
            { status: 500 }
        );
    }
}

// POST: Log out the current user
export async function logoutUser() {
    const response = NextResponse.json({
        message: "Logged out successfully!",
    });

    response.cookies.set("gv_logged_in", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
    });

    response.cookies.set("gv_user_id", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
    });

    return response;
}
