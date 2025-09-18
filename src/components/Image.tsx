import useImage from '@/hooks/Image';
import type React from 'react';

type ImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
    fallback?: string;
    loader?: React.ReactNode;
};

export default function Image({ src = "", fallback, alt = "", loader, ...props }: ImageProps) {
    const img = useImage(src, fallback);

    if (!img) return loader || <Loader />;
    const imageAttributes = attributesToObject(img.attributes);

    return <img src={img.src} alt={alt} {...props} {...imageAttributes} />;
}

const Loader = () => <span role="status" aria-live="polite">Loading image...</span>;

function attributesToObject(attributes: NamedNodeMap): Record<string, string> {
    const ATTRIBUTE_MAP: Record<string, string> = {
        crossorigin: "crossOrigin",
        referrerpolicy: "referrerPolicy",
        srcset: "srcSet",
        usemap: "useMap",
    };
    const result: Record<string, string> = {};
    for (let i = 0; i < attributes.length; i++) {
        const attr = attributes[i];
        const propName = ATTRIBUTE_MAP[attr.name.toLowerCase()] || attr.name;
        result[propName] = attr.value;
    }
    return result;
}

