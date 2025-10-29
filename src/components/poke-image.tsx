import type { PokemonSprites } from '@/types/Pokemon';
import Image from './Image';
import { getSpriteUrl, type SpriteVariant } from '@/lib/sprite-utils';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { CircleQuestionMark } from 'lucide-react';

type PokeImageProps = ComponentProps<typeof Image> & {
  sprites: PokemonSprites;
  variant?: SpriteVariant;
  gender?: 'default' | 'female';
  fallback?: ReactNode;
};

export default function PokeImage({
  sprites,
  variant = 'default',
  gender = 'default',
  fallback,
  className,
  ...props
}: PokeImageProps) {
  const src = getSpriteUrl(sprites, variant, gender);
  return src ? <Image {...props} data-variant={variant} src={src} className={cn("[image-rendering:pixelated] data-[display=showdown]:[image-rendering:normal]", className)} /> : fallback || <Fallback />;
}

function Fallback() {
    return <div className='size-full'>
        <CircleQuestionMark className='size-[50qw] text-white' />
    </div>
}