import { Search } from "./Search";
import { Notifications } from "./Notifications";

export function Header() {
    return (
        <header className="h-16 bg-white border-b border-moon-1 flex items-center justify-between px-8">
            <h2 className="text-xl font-semibold text-moon-5">Overview</h2>
            <div className="flex items-center gap-4">
                <Search />
                <div className="w-px h-6 bg-moon-1 mx-2" />
                <Notifications />
            </div>
        </header>
    );
}
