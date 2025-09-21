import { AspectRatio } from '@/components/ui/aspect-ratio';
import { useEffect, useState } from 'react';

function Pokedex({ ...props }) {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div data-is-open={isOpen} className="flex group justify-center items-center h-screen bg-gray-100 overflow-hidden">
            <div className="relative w-[640px] h-[400px] perspective-[2000px]">
                <LeftPanel />
                <RightPanel isOpen={isOpen} setIsOpen={setIsOpen}>
                    {/* Black Screen */}
                    <div className="w-full h-10 bg-black rounded-sm" />
                    {/* Blue Buttons Grid */}
                    <div className="grid grid-cols-5">
                        {Array(10)
                            .fill(0)
                            .map((_, i) => (
                                <AspectRatio ratio={1}>
                                    <div key={i} className="h-full bg-blue-400 rounded-sm" />
                                </AspectRatio>
                            ))}
                    </div>
                    {/* Small black bars */}
                    <div className="flex gap-2 justify-end
                                    *:rounded-l-full *:rounded-r-full
                                    *:w-10 *:h-2 *:bg-black
                    ">
                        <div />
                        <div />
                    </div>
                    {/* Yellow & White Buttons */}
                    <div className="flex gap-2 items-center">
                        <div className="w-6 h-6 bg-yellow-400 rounded-full shadow-md"></div>
                        <div className="w-6 h-6 bg-white rounded-sm"/>
                        <div className="w-6 h-6 bg-white rounded-sm"/>
                    </div>
                    {/* Bottom Black Bars */}
                    <div className="flex mt-auto *:flex-1/2 gap-14">
                        <div className="h-8 bg-black rounded-sm" />
                        <div className="h-8 bg-black rounded-sm" />
                    </div>
                </RightPanel>
            </div>
        </div>
    );
}

function Screen({ ...props }) {
    return (
        <div className='shadow-black shadow-inner rounded-md overflow-hidden border-2 border-neutral-400 '>
            <div className="bg-neutral-200 h-full shadow-inner flex flex-col items-stretch">
                <div className="screen-top flex justify-center gap-12 py-1">
                    <div className="rounded-full size-2 border-1 border-neutral-400 bg-red-500" />
                    <div className="rounded-full size-2 border-1 border-neutral-400 bg-red-500" />
                </div>
                <AspectRatio ratio={ 16 / 9 }>
                    <div className="bg-black h-full rounded-md mx-0.5">

                    </div>
                </AspectRatio>
                <div className="screen-bottom px-4 py-1 flex justify-between">
                    <div className="rounded-full size-4 border-2 border-neutral-400 bg-red-500"></div>
                    <div className="grill w-12 *:bg-neutral-800 *:h-[1px] flex flex-col justify-evenly">
                        <div className="line" />
                        <div className="line" />
                        <div className="line" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function DPad({ size = 16, onDPadClick }: any) {
    const DPadButton = ({ onClick }: { onClick: () => void }) =>
        <button onClick={onClick} className="bg-neutral-700 cursor-pointer hover:bg-neutral-600 w-full h-full" />;
    return (
        <div className={`w-${size} h-${size}`}>
            <div className="grid grid-cols-3 grid-rows-3 w-full h-full">
                {/* Top row */}
                <div />
                <DPadButton onClick={() => onDPadClick("up")}/>
                <div />
                {/* Middle row */}
                <DPadButton onClick={() => onDPadClick("left")}/>
                <div className="bg-neutral-700 w-full h-full" />
                <DPadButton onClick={() => onDPadClick("right")}/>
                {/* Bottom row */}
                <div />
                <DPadButton onClick={() => onDPadClick("down")}/>
                <div />
            </div>
        </div>
    );
}


function LeftPanelControls({ ...props }) {

    function handleDPadClick(position: string) {
        console.log(position);
    }

    return (
        <div className="left-panel-controls">
            <div className="mt-4 flex justify-between items-center">
                <div className="w-4 h-4 bg-black rounded-full" />
                <div className="w-24 h-6 bg-green-400 rounded-sm" />
            </div>
            <DPad onDPadClick={handleDPadClick}></DPad>
        </div>
    );
}

function LeftPanel({}) {
    return (
        <div className="absolute top-0 left-0 h-full flex z-10">
            {/* Left Panel */}
            <div className="w-[306px] relative z-10 pb-1">
                <div className="bg-red-700 rounded-lg rounded-br-none flex flex-col items-stretch h-full">
                    <div className="panel-header p-4 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)]">
                        {/* Blue Dome and Lights */}
                        <div className="flex gap-1">
                            <div className="w-10 h-10 bg-blue-300 rounded-full border-4 border-white shadow-inner"></div>
                            <div className="flex gap-1 ml-2">
                                <div className="w-2 h-2 bg-red-500 rounded-full" />
                                <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                                <div className="w-2 h-2 bg-green-500 rounded-full" />
                            </div>
                        </div>
                    </div>
                    <div className="panel-content flex-grow flex flex-row items-stretch">
                        <div className="inner-panel-content flex-grow p-4">
                            <Screen />
                            <LeftPanelControls />
                        </div>
                    </div>
                </div>
            </div>
            {/* Hinge */}
            <div className="w-3 rounded-md z-20 pt-[68px]">
                <div className="inset-0 h-full bg-gradient-to-r from-red-800 via-red-700 to-red-800 rounded-md" />
            </div>
        </div>    
    );
}

function RightPanel({ isOpen, setIsOpen, children, flipDuration = 500 }: any) {
    const [ showBack, setShowBack ] = useState(!isOpen);
    useEffect(() => {
        setTimeout(() => setShowBack(!isOpen), flipDuration / 2);
    }, [ isOpen ]);

    return (
        <div
            data-is-open={isOpen}
            data-show-back={showBack}
            onClick={() => setIsOpen(!isOpen)}
            className={`
                absolute group top-0 left-[306px] w-[306px] h-full
                transform-gpu transition-[transform_shadow_position] duration-500 ease-in-out origin-left
                data-[is-open=true]:rotate-y-0 rotate-y-[-180deg] data-[is-open=true]:shadow-none
                z-30 cursor-pointer pt-[72px] pb-1 data-[is-open=true]:left-[318px]
            `}
            style={{
                transformStyle: 'preserve-3d',
            }}
        >
            <div className="flex flex-col bg-red-700 h-full w-full duration-500 transition-[border-radius] rounded-r-lg group-data-[is-open=false]:rounded-tr-none p-4 gap-3">
                <div className="right-panel-content *:hidden">
                    <div className="open group-data-[show-back=false]:block">
                        { children }
                    </div>
                    <div className="closed group-data-[show-back=true]:block">
                        closed
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pokedex;
