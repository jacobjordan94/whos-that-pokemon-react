import { Outlet } from "react-router";

export default function GameLayout() {
    return (
        <div className="game-layout">
            <Outlet />
        </div>
    );
}