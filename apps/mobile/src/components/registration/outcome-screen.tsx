import { Text } from '@habitto/ui';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { BrandButton } from './brand-button';
import { FlowScreen } from './flow-screen';

type OutcomeScreenProps = {
  icon: ReactNode;
  circleClassName: string;
  title: string;
  body: string;
  extra?: ReactNode;
  actionLabel: string;
  actionTone?: 'brand' | 'lime';
  onAction: () => void;
  support?: boolean;
};

function OutcomeScreen({
  icon,
  circleClassName,
  title,
  body,
  extra,
  actionLabel,
  actionTone = 'lime',
  onAction,
  support = false,
}: OutcomeScreenProps) {
  const [notice, setNotice] = useState('');

  return (
    <FlowScreen
      showProgress={false}
      showBack={false}
      footer={
        <View className="gap-3">
          <BrandButton label={actionLabel} tone={actionTone} onPress={onAction} />
          {support ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => setNotice('El soporte se conectará más adelante.')}
              className="items-center py-2"
            >
              <Text className="text-base font-semibold text-habitto-ink">Contactar soporte</Text>
            </Pressable>
          ) : null}
          {notice ? <Text className="text-center text-sm text-neutral-500">{notice}</Text> : null}
        </View>
      }
    >
      <View className="flex-1 items-center justify-center">
        <View className={`h-28 w-28 items-center justify-center rounded-full ${circleClassName}`}>{icon}</View>
        <Text className="mt-8 text-center text-3xl font-bold leading-10 tracking-tight text-habitto-ink">
          {title}
        </Text>
        <Text className="mt-3 text-center text-base leading-6 text-neutral-500">{body}</Text>
        {extra}
      </View>
    </FlowScreen>
  );
}

export { OutcomeScreen };
