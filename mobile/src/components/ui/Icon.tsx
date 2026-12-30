import { systemColors } from '@/constants/misc/systemColors.misc';
import React from 'react';
import { Image, ImageSourcePropType } from 'react-native';
import { SvgProps } from 'react-native-svg';
import type { IconName } from 'root/assets/icons/index';
import { Icons } from 'root/assets/icons/index';

type Props = {
  name   : IconName;
  color? : string;
  sizes? : {
    width  : number;
    height : number;
  };
};

const Icon = ({ name, color, sizes }: Props): React.JSX.Element | null => {
  const icon = Icons[name];

  const width = sizes?.width || 24;
  const height = sizes?.height || 24;

  if (!icon) return null;

  if (typeof icon === 'function') {
    const SvgIcon = icon as React.FC<SvgProps>;

    return (
      <SvgIcon
        width={width}
        height={height}
        fill={color || systemColors.primary}
      />
    );
  }

  return (
    <Image
      source={icon as ImageSourcePropType}
      style={{
        width,
        height,
        ...(color ? { tintColor: color } : {}),
      }}
      resizeMode="contain"
    />
  );
};

export default Icon;