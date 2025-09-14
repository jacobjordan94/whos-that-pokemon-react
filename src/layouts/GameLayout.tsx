import { Outlet } from "react-router";

export default function GameLayout() {
    return (
        <div className="game-layout">
            <div className="max-w-sm m-[0_auto]">
                <Outlet />
            </div>
        </div>
    );
}