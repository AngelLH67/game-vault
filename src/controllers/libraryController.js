
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import {
    getAllLibraryGames,
    addLibraryGame,
    updateLibraryGameStatus,
    removeLibraryGame,
} from "@/models/libraryModel";

// Get the currently logged-in user's ID
async function getUserId() {
    const cookieStore = await cookies();

    if (cookieStore.get("gv_logged_in")?.value !== "true") {
        return null;
    }

    const userId = cookieStore.get("gv_user_id")?.value;

    if (!userId || !/^\d+$/.test(userId)) {
        return null;
    }

    return Number(userId);
}

// GET: Retrieve the user's library games
export async function getLibrary() {
    const userId = await getUserId();

    if (!userId) {
        return NextResponse.json(
            { error: "You must be logged in to access your library." },
            { status: 401 }
        );
    }

    try {
        const games = await getAllLibraryGames(userId);
        return NextResponse.json(games);
    } catch (error) {
        console.error("Library GET error:", error);
        return NextResponse.json(
            { error: "Unable to retrieve library games." },
            { status: 500 }
        );
    }
}

// POST: Add a game to the user's library
export async function createLibraryGame(request) {
    const userId = await getUserId();

    if (!userId) {
        return NextResponse.json(
            { error: "You must be logged in to access your library." },
            { status: 401 }
        );
    }

    try {
        const game = await request.json();

        if (!game.rawg_id || !game.name) {
            return NextResponse.json(
                { error: "Game ID and name are required." },
                { status: 400 }
            );
        }

        const newGame = await addLibraryGame(game, userId);

        return NextResponse.json(
            {
                message: "Game added to library successfully!",
                game: newGame,
            },
            { status: 201 }
        );
    } catch (error) {
        if (error.code === "23505") {
            return NextResponse.json(
                { error: "This game is already in your library." },
                { status: 409 }
            );
        }

        console.error("Library POST error:", error);
        return NextResponse.json(
            { error: "Unable to add game to library." },
            { status: 500 }
        );
    }
}

// PUT: Update a game's play status
export async function updateLibraryGame(request) {
    const userId = await getUserId();

    if (!userId) {
        return NextResponse.json(
            { error: "You must be logged in to access your library." },
            { status: 401 }
        );
    }

    try {
        const { id, status } = await request.json();
        const allowedStatuses = ["Backlog", "Playing", "Completed"];

        if (!id || !allowedStatuses.includes(status)) {
            return NextResponse.json(
                { error: "A valid game ID and status are required." },
                { status: 400 }
            );
        }

        const updatedGame = await updateLibraryGameStatus(
            id,
            status,
            userId
        );

        if (!updatedGame) {
            return NextResponse.json(
                { error: "Game not found in your library." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            message: "Game status updated successfully!",
            game: updatedGame,
        });
    } catch (error) {
        console.error("Library PUT error:", error);
        return NextResponse.json(
            { error: "Unable to update game status." },
            { status: 500 }
        );
    }
}

// DELETE: Remove a game from the user's library
export async function deleteLibraryGame(request) {
    const userId = await getUserId();

    if (!userId) {
        return NextResponse.json(
            { error: "You must be logged in to access your library." },
            { status: 401 }
        );
    }

    try {
        const { id } = await request.json();

        if (!id) {
            return NextResponse.json(
                { error: "Game ID is required." },
                { status: 400 }
            );
        }

        const deletedGame = await removeLibraryGame(id, userId);

        if (!deletedGame) {
            return NextResponse.json(
                { error: "Game not found in your library." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            message: "Game removed from library successfully!",
        });
    } catch (error) {
        console.error("Library DELETE error:", error);
        return NextResponse.json(
            { error: "Unable to remove game from library." },
            { status: 500 }
        );
    }
}
