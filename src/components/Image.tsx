import useImage from '@/hooks/Image';
import type React from 'react';
import { Spinner } from './ui/spinner';
import type { ComponentProps } from 'react';

type ImageProps = ComponentProps<'img'> & {
    fallback?: string;
    loader?: React.ReactNode;
};

export default function Image({ src = "", fallback, alt = "", loader, ...props }: ImageProps) {
    const { image: img, loading } = useImage(src, fallback);

    if (loading || !img) return loader || <Loader />;
    
    const imageAttributes = attributesToObject(img.attributes);
    return <img src={img.src} alt={alt} {...props} {...imageAttributes} />;
}

const Loader = () => <Spinner role="status" aria-live="polite"/>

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

