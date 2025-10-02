import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { NavLink } from "react-router";
import Pokedex from "../pokedex/pokedex-primitives.components";
import { createContext, useContext, useMemo } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";

type NavItem = { path: string, icon: any, label: string };
type NavItemGroup = { name: string, navItems: NavItem[] };
export type NavItems = (NavItem | NavItemGroup)[];
type HeaderContext = { currentPath: string | undefined, navItems: NavItems };
const Context = createContext<HeaderContext>({ currentPath: undefined, navItems: [] });

const Base = ({ children }: any) => {
    return (
        <header className="text-white bg-gradient-to-r from-red-600 via-red-700 to-red-600 drop-shadow-black/50 drop-shadow-lg relative font-[]">
            <div className="max-w-7xl w-7xl m-auto lg:px-8 inset-shadow-black">
                <div className="flex flex-col p-4 pb-2 space-y-4">
                    { children }
                </div>
            </div>

        </header>
    );
};

const HeaderPanel = ({ asChild, ...props }: any) => {
    const Comp = asChild ? Slot : 'div';
    const defaultClasses = 'header-panel';
    return (
        <Comp {...props} className={cn(defaultClasses, props.className)} />
    );
};

const TopHeader = ({}) => 
    <HeaderPanel className="header-top">
        {/* Logo/LEDs */}
        <NavLink to="/" className="flex space-x-2 h-full gap-4">
            <Pokedex.LED color="bg-blue-500" className="size-18" glare variant="default" size="large" border />
            <div className="smaller-leds flex gap-1">
                <Pokedex.LED color="bg-red-500" className="size-6" glare variant="sunken" size="small" />
                <Pokedex.LED color="bg-yellow-500" className="size-6" glare variant="sunken" size="small" />
                <Pokedex.LED color="bg-green-500" className="size-6" glare variant="sunken" size="small" />
            </div>
        </NavLink>
    </HeaderPanel>;

const BottomHeader = ({}) => 
    <HeaderPanel className="header-bottom">
        <Navigation />
    </HeaderPanel>;

const NavButtonBase = ({ asChild, children, ...props }: any) => {
    const Comp = asChild ? Slot : NavLink;
    return (
        <Comp {...props} className={cn(
            "min-w-[84px] text-center py-1 font-mono font-semibold text-xs sm:text-sm transition-all duration-200 rounded-s-full rounded-e-full",
            "hover:inset-shadow-black/30 hover:inset-shadow-sm hover:bg-radial to-transparent via-white/10 from-transparent",
            "aria-[current=page]:inset-shadow-black/30 aria-[current=page]:inset-shadow-sm aria-[current=page]:font-semibold",
            "aria-[current=page]:bg-radial",
            "data-[is-active=true]:inset-shadow-black/30 data-[is-active=true]:inset-shadow-sm data-[is-active=true]:font-semibold",
            "data-[is-active=true]:bg-radial",
            props.className,
        )}>
            {children}
        </Comp>
    );
}

const HeaderNavLink = (props: NavItem) => {
    return <NavButtonBase to={props.path}>
        { props.label }
    </NavButtonBase>
}

const NavButton = NavButtonBase;

const PaletteDropdown = ({ navGroup, currentPath }: { navGroup: NavItemGroup, currentPath?: string }) => {
    const isActive = useMemo(() => {
        if(!navGroup || !currentPath) return;
        return navGroup.navItems.some(ni => ni.path === currentPath);
    }, [navGroup, currentPath])
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <NavButton asChild className={cn()}>
                    <button data-is-active={isActive}>
                        { navGroup.name } ▾
                    </button>
                </NavButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                className="flex flex-col bg-red-600 rounded-lg mt-4 p-1 min-w-[112px] gap-1"
                align="start"
            >
                <DropdownMenuItem asChild>
                    <NavButton to="/palette/1">
                        Standard
                    </NavButton>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <NavButton to="/hover-palette/1">
                        Hover
                    </NavButton>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

const Navigation = ({}) => {
    const { navItems, currentPath } = useContext(Context);
    const NavItem = ({ navItem }: { navItem: NavItem | NavItemGroup }) => {
        if('navItems' in navItem && Array.isArray(navItem.navItems)) {
            return <PaletteDropdown navGroup={navItem} currentPath={currentPath} />
        }
        const item = navItem as NavItem;
        return <HeaderNavLink
            path={item.path}
            icon={item.icon}
            label={item.label}
        />
    };
    return (
        <nav className="flex space-x-1 sm:space-x-4">
            { navItems.map((ni, i) => <NavItem key={i} navItem={ni} />) }
        </nav>
    );
}

export default { Base, NavButtonBase, HeaderNavLink, Navigation, TopHeader, BottomHeader, Context };