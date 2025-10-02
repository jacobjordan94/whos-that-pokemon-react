import { useLocation } from "react-router";
import Primitives, { type NavItems } from "./header.primitives";

const navItems: NavItems = [
    { path: '/', icon: '', label: 'Home' },
    { path: '/pokedex/1', icon: '', label: 'Pokedex' },
    {
        name: 'Palette',
        navItems: [
            { path: '/palette/1', icon: '', label: 'Standard' },
            { path: '/hover-palette/1', icon: '', label: 'Hover' },
        ],
    },
];

const Header = ({}) => {
    const location = useLocation();
    return (
        <Primitives.Context value={{ navItems, currentPath: location.pathname }}>
            <Primitives.Base>
                <Primitives.TopHeader />
                <Primitives.BottomHeader />
            </Primitives.Base>
        </Primitives.Context>
    );
};

export default Header;