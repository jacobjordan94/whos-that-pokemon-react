import { rgbToHex } from "@/lib/utils";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@radix-ui/react-select";

function Color({ ...props }) {
    return (
        <div className="palette-color px-4">
            <div className="group color-container cursor-pointer transition-[scale_translate] rounded-md overflow-hidden shadow-black hover:scale-110 hover:shadow-md hover:-translate-y-8">
                <AspectRatio className="transition-[border-radius] rounded-b-md group-hover:rounded-b-none" ratio={ 1 } style={{ backgroundColor: `rgb(${props.color[0]},${props.color[1]},${props.color[2]})` }} />
                <ColorValues rgb={props.color} view={props.view} />
            </div>
        </div>
    );
}

function ColorValues({ rgb: [ r, g, b ], view = 'rgb' }: {rgb: number[], view: 'rgb' | 'rgba' | 'hex' }) {
    return (
        <div data-view={view} className="palette-colors group text-center *:hidden text-xs py-2 px-0.5">
            <div className="color rgb group-data-[view=rgb]:block" >
                { `rgb(${r}, ${g}, ${b})` }
            </div>
            <div className="color rgba group-data-[view=rgba]:block">
                { `rgba(${r}, ${g}, ${b}, 255)` }
            </div>
            <div className="color hex group-data-[view=hex]:block">
                { rgbToHex(r, g, b).toUpperCase() }
            </div>
        </div>
    );
}

function ViewSelect({...props}) {
    return (
        <Select onValueChange={props.onValueChange} value={ props.currentView }>
            <SelectTrigger>
                <SelectValue className="w-full">{ props.currentView }</SelectValue>
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectItem value="rgb">rgb</SelectItem>
                    <SelectItem value="rgba">rgba</SelectItem>
                    <SelectItem value="hex">hex</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}


export default { Color, ColorValues, ViewSelect };