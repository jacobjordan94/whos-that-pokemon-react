import { AspectRatio } from "../ui/aspect-ratio";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { TriangleIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { useButtonPress } from "@/contexts/button-press-context";

type ButtonBaseProps = ComponentProps<typeof Button> & {
    asChild?: boolean;
};
const ButtonBase = ({ asChild = true, className, ...props }: ButtonBaseProps) => {
    const Comp = asChild ? Slot : Button;
    return <Comp { ...props }
            className={cn(
                "bg-gradient-to-b from-neutral-500 via-neutral-600 to-neutral-700 drop-shadow-black/50 drop-shadow-sm", 
                "active:drop-shadow-xs active:scale-[99%]",
                "hover:via-neutral-500 transition-colors hover:cursor-pointer",
                className
            )}
        />
}

const Base = ({ children, className }: any) =>
    <main className={cn("pokedex-base landscape:aspect-[16/9] portrait:w-full portrait:h-full", className)}>
        {children}
    </main>

const Screen = ({ children }: any) =>
    <AspectRatio ratio={16/9} className="screen-bezel px-[6%] flex items-center bg-yellow-50 shadow-black/30 shadow-md rounded-md relative overflow-hidden">
        {/* Glass reflection effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/75 via-white/5 to-transparent pointer-events-none z-10" />
        {/* Screen glare top-left */}
        <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-gradient-to-br from-white/30 to-transparent rounded-tl-md pointer-events-none blur-sm z-10" />
        <AspectRatio ratio={16/9} className="screen h-full bg-black rounded-lg shadow-inner relative overflow-hidden">
            {/* Vignette effect */}
            <div
                className="absolute inset-0 pointer-events-none z-10"
                style={{ background: 'radial-gradient(circle at center, transparent 1%, rgba(0,0,0,0.15))' }}
            />
            <div className="relative w-full h-full">
                { children }
            </div>
        </AspectRatio>
    </AspectRatio>;

const LED = ({ border = false, on = false, glare = false, size, color = "bg-blue-500", variant, className }: any) => {
    return (
        // Glare here
        <div 
            data-border={border} data-size={size}
            className={cn(
                "led rounded-full overflow-hidden aspect-square bg-white/50", 
                "data-[border=true]:border-2 border-white",
                "h-[25%] data-[size=large]:h-[75%]",
                className
            )}

        >
            {/* // Need Shadow here */}
            <div data-sunken={variant === 'sunken'} data-glare={glare} data-on={on} className={
                cn(
                    "size-full rounded-full",
                    "data-[sunken=true]:inset-shadow-sm inset-shadow-black/70",
                    "data-[glare=true]:bg-radial-[at_25%_25%] from-white/70 to-transparent to-75%",
                    "data-[on=true]:animate-pulse", 
                    color,
                )
            } />
        </div>
    );
}

type DPadProps = ComponentProps<'div'> & {
    onPokedexButton: (val: 'up' | 'down' | 'left' | 'right') => void;
};
const DPad = ({ onPokedexButton, className, ...props }: DPadProps) => {
    const { pressedButton } = useButtonPress();

    const DPadButton = ({ direction }: any) => {
        let rotation, rounded = 'rounded-md ', shadow = '';
        switch (direction) {
            case 'up':
                rotation = '0deg';
                rounded += 'rounded-b-none';
                shadow = 'shadow-[0_-2px_4px_0_rgba(0,0,0,0.3)]';
                break;
            case 'down':
                rotation = '180deg';
                rounded += 'rounded-t-none';
                shadow = 'shadow-[0_2px_4px_0_rgba(0,0,0,0.3)]';
                break;
            case 'left':
                rotation = '-90deg';
                rounded += 'rounded-r-none';
                shadow = 'shadow-[-2px_0_4px_0_rgba(0,0,0,0.3)]';
                break;
            case 'right':
                rotation = '90deg';
                rounded += 'rounded-l-none';
                shadow = 'shadow-[2px_0_4px_0_rgba(0,0,0,0.3)]';
                break;
        }

        const isPressed = pressedButton === direction;

        return (
            <Button
                variant="dpad"
                size="full"
                data-pressed={isPressed}
                className={cn(
                    rounded,
                    shadow,
                    "data-[pressed=true]:drop-shadow-xs data-[pressed=true]:scale-[99%]"
                )}
                onClick={() => onPokedexButton(direction)}
            >
                <TriangleIcon style={{ transform: `rotate(${rotation})` }}
                              className="text-white/20"
                />
            </Button>
        );
    }
    return (
        <div {...props} className={cn("d-pad-wrap aspect-square w-[20cqw] bg-red-600 rounded-full", className)}>
            <div className="grid grid-cols-3 aspect-square size-full">
                <div /><DPadButton  direction="up"/><div />
                <DPadButton direction="left" /><div className="bg-neutral-600 z-10" /><DPadButton direction="right" />
                <div /><DPadButton direction="down" /><div />
            </div>
        </div>
    );
}

type PrimaryButtonsProps = ComponentProps<'div'> & { onPokedexButton: (val: 'a' | 'b') => void };
const PrimaryButtons = ({ onPokedexButton, className, ...props }: PrimaryButtonsProps) => {
    const { pressedButton } = useButtonPress();
    const textShadow = '0px 1px 0px rgba(255,255,255,.1), 0px -1px 0px rgba(0,0,0,.7)';
    return (
        <div {...props} className={cn("primary-buttons flex gap-[2cqw] items-end justify-end", className)}>
            <ButtonBase asChild>
                <Button
                    variant="pokedexPrimary"
                    data-pressed={pressedButton === 'b'}
                    className={cn(
                        "aspect-square rounded-full h-[50%] text-[7cqw]",
                        "data-[pressed=true]:drop-shadow-xs data-[pressed=true]:scale-[99%]"
                    )}
                    style={{ textShadow }}
                    onClick={() => onPokedexButton('b')}
                >
                    <span className="translate-y-[-0.35cqh]">
                        B
                    </span>
                </Button>
            </ButtonBase>
            <ButtonBase asChild>
                <Button
                    variant="pokedexPrimary"
                    data-pressed={pressedButton === 'a'}
                    className={cn(
                        "aspect-square rounded-full h-[50%] text-[7cqw] mb-[4cqh]",
                        "data-[pressed=true]:drop-shadow-xs data-[pressed=true]:scale-[99%]"
                    )}
                    style={{ textShadow }}
                    onClick={() => onPokedexButton('a')}
                >
                    <span className="translate-y-[-0.35cqh]">
                        A
                    </span>
                </Button>
            </ButtonBase>
        </div>
    );
};

type StartSelectButtonProps = ComponentProps<'div'> & { onPokedexButton: (val: 'start' | 'select') => void };
const StartSelectButtons = ({ className, onPokedexButton, ...props }: StartSelectButtonProps) => {
    const { pressedButton } = useButtonPress();
    return (
        <div {...props} className={cn("start-select-buttons space-x-[4cqw] flex text-[4cqw] *:items-center font-extrabold font-[Sans-Serif] items-end", className)}>
            <div className="flex flex-col">
                <ButtonBase asChild>
                    <Button
                        variant="start/select"
                        data-pressed={pressedButton === 'select'}
                        className={cn(
                            "w-[16cqw] h-[2cqh]",
                            "data-[pressed=true]:drop-shadow-xs data-[pressed=true]:scale-[99%]"
                        )}
                        onClick={() => onPokedexButton('select')}
                    />
                </ButtonBase>
                <span className="tracking-[0.3cqw] text-black/30">Select</span>
            </div>
            <div className="flex flex-col">
                <ButtonBase asChild>
                    <Button
                        variant="start/select"
                        data-pressed={pressedButton === 'start'}
                        className={cn(
                            "w-[16cqw] h-[2cqh]",
                            "data-[pressed=true]:drop-shadow-xs data-[pressed=true]:scale-[99%]"
                        )}
                        onClick={() => onPokedexButton('start')}
                    />
                </ButtonBase>
                <span className="tracking-[0.3cqw] text-black/30">Start</span>
            </div>
        </div>
    );
}


const Panel = ({ children, Header, className }: any) =>
    <div className={cn("panel flex flex-col overflow-hidden", className)}>
        <div className="panel-header-wrap flex-2/12 relative z-10 portrait:flex-1/12">
            { Header }
        </div>
        <div className="panel-content flex-10/12 overflow-hidden portrait:flex-11/12">
            { children }
        </div>
    </div>;

const LeftPanel = ({ children, className }: any) =>
    <Panel className={cn("left-panel *:rounded-l-xl", className)}>
        <div className="panel-left-content bg-red-600 h-full">
            { children }
        </div>
    </Panel>;

const Header = ({}) =>
    <div className="right-panel-header flex h-full p-4 space-x-2 shadow-black/30 shadow-md ps-[3%] bg-radial from-transparent to-red-700/80">
        <LED color="bg-blue-500"   glare variant="default" size="large" border />
        <LED color="bg-red-500" className="ms-[3%]"  glare variant="sunken" size="small" shine />        
        <LED color="bg-yellow-500" glare variant="sunken" size="small" shine />
        <LED color="bg-green-500"  glare variant="sunken" size="small" shine />
    </div>

const Hinge = ({}) =>
    <div className="
        pokedex-hinge w-[2%] h-full
        bg-gradient-to-r from-red-600/20 via-red-600 to-red-600/20 drop-shadow-black/60 drop-shadow-md
        portrait:hidden
        "
    />

const RightPanel = ({children, className, onPokedexButton }: any) =>
    <Panel
        Header={<Header />}
        className={cn("right-panel bg-red-600 rounded-xl rounded-bl-none portrait:rounded-bl-xl @container", className)}
    >   
        <div className="flex size-full items-stretch">
            <Hinge />
            <div className="right-panel-content h-full p-[3.5%] rounded-md flex-grow flex flex-col justify-between">
                <Screen>
                    { children }
                </Screen>
                <div className="controls flex-1 @container flex">
                    <div className="buttons-container flex justify-between mt-auto h-[50%] w-full">
                        <DPad onPokedexButton={onPokedexButton} />
                        <StartSelectButtons onPokedexButton={onPokedexButton} />
                        <PrimaryButtons onPokedexButton={onPokedexButton} />
                    </div>
                </div>
            </div>
        </div>
    </Panel>

export default {
    Base, Screen, LED, LeftPanel, RightPanel, DPad, Hinge
};