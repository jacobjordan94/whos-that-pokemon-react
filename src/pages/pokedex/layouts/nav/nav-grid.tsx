import { useState, type ComponentProps } from "react";
import PokedexGridLayout from "../grid";
import type { PokedexNavItems } from "./nav";
import { useNavigate } from "react-router";

type PokedexGridNavigation = ComponentProps<typeof PokedexGridLayout> & {
    navItems: PokedexNavItems;
};
export default function PokedexGridNavigation({ navItems, rows, cols, className, ...props }: PokedexGridNavigation) {
    const [ current, setCurrent ] = useState<number>(0);
    const navigate = useNavigate();

    function onSelect(index: number) {
        navigate(navItems[index].to);
    }

    return (
        <PokedexGridLayout {...props} rows={rows} cols={cols} setCurrent={_current => setCurrent(_current)} onChoose={_index => onSelect(_index)} className={className}>
        { navItems.map((ni, i) => 
            <div data-selected={i === current} key={ni.label + i} className="nav-item m-auto space-y-[2cqw] duration-500 transition-opacity opacity-50 data-[selected=true]:opacity-100">
                <ni.icon className="mx-auto" />
                <span className="capitalize">{ ni.label }</span>
            </div>
        )}
        </PokedexGridLayout>
    );
}