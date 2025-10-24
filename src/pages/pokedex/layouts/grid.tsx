import { useEffect, useState, type ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { usePokedexButtons } from "@/contexts/pokedex-buttons";
import { useNavigate } from "react-router";

type PokedexGridLayoutProps = ComponentProps<'div'> & {
    rows?: number | string,
    cols?: number | string,
    asChild?: boolean;
    setCurrent?: (val: number) => void;
    onChoose?: (val: number) => void;
};
export default function PokedexGridLayout({ rows = 2, cols = 2, setCurrent, onChoose, asChild, className, ...props }: PokedexGridLayoutProps) {
    const Comp = asChild ? Slot : 'div';
    
    const { registerHandler } = usePokedexButtons();
    const [ currentRow, setCurrentRow] = useState(0);    
    const [ currentCol, setCurrentCol ] = useState(0);

    const navigate = useNavigate();

    useEffect(() => {
        if(!registerHandler) return;
        registerHandler(button => {
            switch(button) {
                case 'left': {
                    const prevCol = currentCol - 1;
                    if(prevCol >= 0) {
                        setCurrentCol(prevCol);
                        setCurrent && setCurrent(currentRow * +cols + prevCol);
                    }
                }; break;
                case 'right': {
                    const nextCol = currentCol + 1;
                    if(nextCol < +cols) {
                        setCurrentCol(nextCol);
                        setCurrent && setCurrent(currentRow * +cols + nextCol);
                    }
                } break;
                case 'up': {
                    const prevRow = currentRow - 1;
                    if(prevRow >= 0) {
                        setCurrentRow(prevRow);
                        setCurrent && setCurrent(prevRow * +cols + currentCol);
                    }
                } break;
                case 'down': {
                    const nextRow = currentRow + 1;
                    if(nextRow < +rows) {
                        setCurrentRow(nextRow);
                        setCurrent && setCurrent(nextRow * +cols + currentCol);
                    }
                } break;
                case 'a': onChoose && onChoose(currentRow * +cols + currentCol); break;
                case 'b': navigate('..'); break;
            }
        });
    }, [ registerHandler, currentCol, currentRow, rows, cols, setCurrent ]);

    return (
        <Comp {...props} 
            className={cn(
                "pokedex-grid-layout grid size-full", 
                className,
            )}
            style={{
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
            }}
        />
    );
}