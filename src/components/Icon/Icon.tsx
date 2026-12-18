import React from 'react';
import arrowSvg from '@Icons/arrow.svg';
import annulSvg from '@Icons/annul.svg';
import backgroundSvg from '@Icons/background.svg';
import dieSvg from '@Icons/die.svg';
import dieDisabledSvg from '@Icons/disabled-die.svg';
import pauseSvg from '@Icons/pause.svg';
import playSvg from '@Icons/play.svg';

type Icon = 'annul' | 'arrow' | 'background' | 'die' | 'dieDisabled' | 'pause' | 'play';

const iconMapper: Record<Icon, string> = {
    annul: annulSvg,
    arrow: arrowSvg,
    background: backgroundSvg,
    die: dieSvg,
    dieDisabled: dieDisabledSvg,
    pause: pauseSvg,
    play: playSvg,
};

interface IconProps {
    alt: string;
    icon: Icon;
    className?: string;
    height?: string;
    width?: string;
    tinted?: boolean; // drawn in the current text colour instead of white
}

export const Icon: React.FC<IconProps> = ({ alt, className, icon, height, width, tinted }) =>
    tinted ? (
        <span
            className="icon-tinted"
            role={alt ? 'img' : undefined}
            aria-label={alt || undefined}
            style={{ '--icon': `url("${iconMapper[icon]}")`, height, width } as React.CSSProperties}
        />
    ) : (
        <img className={className} src={iconMapper[icon]} alt={alt} height={height} width={width} />
    );
