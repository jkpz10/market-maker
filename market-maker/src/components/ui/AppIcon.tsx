import type { LucideIcon } from 'lucide-react-native';
import { colors } from '@/constants/theme';

type Props = {
  icon: LucideIcon;
  size?: number;
  color?: string;
  fill?: string;
  strokeWidth?: number;
};

export function AppIcon({
  icon: Icon,
  size = 20,
  color = colors.secondary,
  fill = 'none',
  strokeWidth = 2,
}: Props) {
  return (
    <Icon accessible={false} size={size} color={color} fill={fill} strokeWidth={strokeWidth} />
  );
}
