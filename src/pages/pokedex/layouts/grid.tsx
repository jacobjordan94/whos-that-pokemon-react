import { Children, useEffect, useMemo, useState, useImperativeHandle, forwardRef, type ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { usePokedexButtons } from "@/contexts/pokedex-buttons";
import { useNavigate, useOutletContext } from "react-router";
import type { PokedexButton, PokedexOutletContext } from "@/layouts/pokedex-layout";

export type GridLayoutHandle = {
    scrollToIndex: (index: number) => void;
    scrollToPage: (page: number) => void;
    getCurrentIndex: () => number;
    reset: () => void;
};

type PokedexGridLayoutProps = ComponentProps<'div'> & {
    rows?: number | string,
    cols?: number | string,
    asChild?: boolean;
    setCurrent?: (val: number) => void;
    onChoose?: (val: number) => void;
    direction?: 'horizontal' | 'vertical';
    loop?: boolean;
    showControls?: boolean;
};
const PokedexGridLayout = forwardRef<GridLayoutHandle, PokedexGridLayoutProps>(({
    rows = 2, cols = 2,
    setCurrent, onChoose,
    asChild, className, children,
    direction = 'horizontal',
    loop = true,
    showControls = true,
    ...props
}, ref) => {

    const Comp = asChild ? Slot : 'div';
    const { registerHandler } = usePokedexButtons();
    const [ currentRow, setCurrentRow] = useState(0);    
    const [ currentCol, setCurrentCol ] = useState(0);
    const [ page, setPage ] = useState(1);
    const { setFooterControls, setFooterDisplay } = useOutletContext<PokedexOutletContext>();

    const limit = useMemo(() => (+rows * +cols), [ rows, cols ]);
    const range = useMemo(() => ({
        start: (page - 1) * limit,
        end: page * limit,
    }), [ page, limit ]);
    const visibleChildren = useMemo(() => {
        return Children.toArray(children).slice(range.start, range.end);
    }, [ range, children ])
    const totalPages = useMemo(() => Math.ceil(Children.toArray(children).length / limit), [ children, limit ]);

    const navigate = useNavigate();

    // Expose imperative handle for programmatic navigation
    useImperativeHandle(ref, () => ({
        scrollToIndex: (index: number) => {
            const totalItems = Children.toArray(children).length;
            const clampedIndex = Math.max(0, Math.min(index, totalItems - 1));

            const newPage = Math.floor(clampedIndex / limit) + 1;
            const pageOffset = (newPage - 1) * limit;
            const indexInPage = clampedIndex - pageOffset;
            const newRow = Math.floor(indexInPage / +cols);
            const newCol = indexInPage % +cols;

            setPage(newPage);
            setCurrentRow(newRow);
            setCurrentCol(newCol);
            setCurrent?.(clampedIndex);
        },
        scrollToPage: (targetPage: number) => {
            const clampedPage = Math.max(1, Math.min(targetPage, totalPages));
            setPage(clampedPage);
            setCurrentRow(0);
            setCurrentCol(0);
            setCurrent?.((clampedPage - 1) * limit);
        },
        getCurrentIndex: () => {
            const pageOffset = (page - 1) * limit;
            return pageOffset + currentRow * +cols + currentCol;
        },
        reset: () => {
            setPage(1);
            setCurrentRow(0);
            setCurrentCol(0);
            setCurrent?.(0);
        }
    }), [page, currentRow, currentCol, limit, cols, totalPages, children, setCurrent]);

    useEffect(() => {
        if(!registerHandler && !setFooterControls && !setFooterDisplay) return;
        let buttonDirections: PokedexButton[];
        if(rows === 1) {
            buttonDirections = ['left', 'right'];
        } else if(cols === 1) {
            buttonDirections = ['up', 'down'];
        } else {
            buttonDirections = ['up', 'down', 'left', 'right'];
        }
        setFooterControls([{ label: 'navigate', buttons: buttonDirections }, { label: 'select', buttons: ['a'] }, { label: 'back', buttons: ['b'] }]);

        const cleanup = registerHandler(button => {
            const pageOffset = (page - 1) * limit;
            switch(button) {
                case 'left': {
                    const prevCol = currentCol - 1;
                    if(prevCol >= 0) {
                        setCurrentCol(prevCol);
                        setCurrent && setCurrent(pageOffset + currentRow * +cols + prevCol);
                    } else if(direction === 'horizontal') {
                        // Go to previous page
                        const prevPage = page - 1;
                        if(prevPage >= 1) {
                            setPage(prevPage);
                            setCurrentCol(+cols - 1);
                            setCurrentRow(0);
                            setCurrent && setCurrent((prevPage - 1) * limit + (+cols - 1));
                        } else if(loop) {
                            // Go to last page
                            setPage(totalPages);
                            setCurrentCol(+cols - 1);
                            setCurrentRow(0);
                            setCurrent && setCurrent((totalPages - 1) * limit + (+cols - 1));
                        }
                    }
                }; break;
                case 'right': {
                    const nextCol = currentCol + 1;
                    if(nextCol < +cols) {
                        setCurrentCol(nextCol);
                        setCurrent && setCurrent(pageOffset + currentRow * +cols + nextCol);
                    } else if(direction === 'horizontal') {
                        // Go to next page
                        const nextPage = page + 1;
                        if(nextPage <= totalPages) {
                            setPage(nextPage);
                            setCurrentCol(0);
                            setCurrentRow(0);
                            setCurrent && setCurrent((nextPage - 1) * limit);
                        } else if(loop) {
                            // Go to first page
                            setPage(1);
                            setCurrentCol(0);
                            setCurrentRow(0);
                            setCurrent && setCurrent(0);
                        }
                    }
                } break;
                case 'up': {
                    const prevRow = currentRow - 1;
                    if(prevRow >= 0) {
                        setCurrentRow(prevRow);
                        setCurrent && setCurrent(pageOffset + prevRow * +cols + currentCol);
                    } else if(direction === 'vertical') {
                        // Go to previous page
                        const prevPage = page - 1;
                        if(prevPage >= 1) {
                            setPage(prevPage);
                            setCurrentRow(+rows - 1);
                            setCurrentCol(0);
                            setCurrent && setCurrent((prevPage - 1) * limit + (+rows - 1) * +cols);
                        } else if(loop) {
                            // Go to last page
                            setPage(totalPages);
                            setCurrentRow(+rows - 1);
                            setCurrentCol(0);
                            setCurrent && setCurrent((totalPages - 1) * limit + (+rows - 1) * +cols);
                        }
                    }
                } break;
                case 'down': {
                    const nextRow = currentRow + 1;
                    if(nextRow < +rows) {
                        setCurrentRow(nextRow);
                        setCurrent && setCurrent(pageOffset + nextRow * +cols + currentCol);
                    } else if(direction === 'vertical') {
                        // Go to next page
                        const nextPage = page + 1;
                        if(nextPage <= totalPages) {
                            setPage(nextPage);
                            setCurrentRow(0);
                            setCurrentCol(0);
                            setCurrent && setCurrent((nextPage - 1) * limit);
                        } else if(loop) {
                            // Go to first page
                            setPage(1);
                            setCurrentRow(0);
                            setCurrentCol(0);
                            setCurrent && setCurrent(0);
                        }
                    }
                } break;
                case 'a': onChoose && onChoose(pageOffset + currentRow * +cols + currentCol); break;
                case 'b': navigate('..'); break;
            }
        });

        return cleanup;
    }, [ registerHandler, currentCol, currentRow, rows, cols, setCurrent, direction, page, limit, totalPages, loop, navigate, onChoose ]);

    return (
        <Comp {...props} 
            className={cn(
                "pokedex-grid-layout grid", 
                className,
            )}
            style={{
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
            }}
        >
        { asChild ? children : visibleChildren }
        </Comp>
    );
});

PokedexGridLayout.displayName = 'PokedexGridLayout';

export default PokedexGridLayout;