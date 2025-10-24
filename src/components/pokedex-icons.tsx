import type { PokedexControl } from '@/layouts/pokedex-layout';
import { cn } from '@/lib/utils';
import {
    Cross,
    Circle,
    CircleSmall,
    ArrowBigLeft, 
    ArrowBigRight,
    ArrowBigUp,
    ArrowBigDown,
    Minus,
    MoveHorizontal,
    MoveVertical,
    Hourglass,
} from 'lucide-react';
import type { ComponentProps } from 'react';

const PrimaryButtonIcon = ({ className, children, ...props }: ComponentProps<'svg'>) =>
    <span className='inline-flex @container aspect-square items-center justify-center relative'>
        <Circle {...props} className={cn('', className)} />
        <span className='text-[50cqw] absolute'>
            { children }
        </span>
    </span>;

const SmallPrimaryButtonIcon = ({ className, children, ...props }: ComponentProps<'svg'>) =>
    <span className='inline-flex @container aspect-square items-center justify-center relative'>
        <CircleSmall {...props} className={cn('', className)} />
        <span className='text-[30cqw] absolute'>
            { children }
        </span>
    </span>;

const A = ({...props}) => <PrimaryButtonIcon {...props}>A</PrimaryButtonIcon>;
const B = ({...props}) => <PrimaryButtonIcon {...props}>B</PrimaryButtonIcon>;
const ASmall = ({...props}) => <SmallPrimaryButtonIcon {...props}>A</SmallPrimaryButtonIcon>;
const BSmall = ({ ...props}) => <SmallPrimaryButtonIcon {...props}>B</SmallPrimaryButtonIcon>;

export const PKDXUI = {
    DPad: Cross,
    Up: ArrowBigUp,
    Down: ArrowBigDown,
    Left: ArrowBigLeft,
    Right: ArrowBigRight,
    LeftRight: MoveHorizontal,
    UpDown: MoveVertical,
    A, B, ASmall, BSmall,
    Loading: Hourglass,
};

export function getIcon(control: PokedexControl) {
    const oneButton = control.buttons.length === 1;
    const twoButtons = control.buttons.length === 2;
    const fourButtons = control.buttons.length === 4;
    const firstButton = control.buttons.at(0);
    switch(true) {
        case oneButton && firstButton === 'a':      return A;
        case oneButton && firstButton === 'b':      return B;
        case oneButton && firstButton === 'up':     return ArrowBigUp;
        case oneButton && firstButton === 'down':   return ArrowBigDown;
        case oneButton && firstButton === 'left':   return ArrowBigLeft;
        case oneButton && firstButton === 'right':  return ArrowBigRight;
        case oneButton && firstButton === 'select':
        case oneButton && firstButton === 'start':  return Minus;
        case twoButtons && 
            control.buttons.includes('left') &&
            control.buttons.includes('right'):      return MoveHorizontal;
        case twoButtons && 
            control.buttons.includes('up') &&
            control.buttons.includes('down'):       return MoveVertical;
        case fourButtons && // @ts-ignore
            ['up', 'down', 'left', 'right'].every(dir => control.buttons.includes(dir)): 
                                                    return Cross;
        default: return null;
    }
}
