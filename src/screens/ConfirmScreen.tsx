import {Text, TouchableOpacity, View} from 'react-native';
import React, {
  FunctionComponent,
  useCallback,
  useEffect,
  useState,
} from 'react';
import LoadingBtn from '@components/LoadingBtn';
import {goBack} from '../hooks/useAppNavigate';
import Animated, {useSharedValue, withTiming} from 'react-native-reanimated';
import {showMessage} from 'react-native-flash-message';

type Props = {
  route: {
    params: {
      title?: string;
      onAccept?: () => void;
      onCancel?: () => void;
    };
  };
};

const heightContent = 160;
const ConfirmScreen: FunctionComponent<Props> = ({
  route: {
    params: {title, onAccept, onCancel},
  },
}) => {
  const [loadding, setLoadding] = useState<boolean>(false);
  const transTop = useSharedValue(heightContent);

  const onClose = useCallback(() => {
    transTop.value = withTiming(heightContent, {duration: 400});
    setTimeout(goBack, 400);
  }, [transTop]);

  const accept = useCallback(async () => {
    try {
      setLoadding(true);
      await onAccept?.();
    } catch (error: any) {
      showMessage({
        ...error?.data,
        type: 'warning',
      });
    }
    setLoadding(false);
    onClose();
  }, [onAccept, onClose]);

  const cancel = useCallback(() => {
    if (loadding) {
      return;
    }
    onCancel?.();
    onClose();
  }, [loadding, onCancel, onClose]);

  useEffect(() => {
    transTop.value = withTiming(0, {duration: 400});
  }, [transTop]);

  return (
    <Animated.View
      className={'flex-1'}
      style={{transform: [{translateY: transTop}]}}>
      <TouchableOpacity className={'flex-1'} onPress={onClose} />
      <View className={'bg-ink100 rounded-2xl p-1 pt-2 gap-y-5'} style={{height: heightContent}}>
        <View className={'w-full h-1 justify-center items-center'}>
          <View className={'h-1 bg-black600 w-[90px] rounded'} />
        </View>
        {title && <Text className={'ts-18s text-green-700 gap-x-1 p-1'}>{title}</Text>}
        <View className={'flex-row gap-x-1 p-1'}>
          <LoadingBtn
            disable={loadding}
            className={'border border-orange500 flex-1 rounded-xl'}
            onPress={cancel}>
            <Text className={'ts-16s text-orange500'}>Hủy</Text>
          </LoadingBtn>
          <LoadingBtn
            loading={loadding}
            className={'border border-primaryA700 flex-1 rounded-xl'}
            onPress={accept}>
            <Text className={'ts-16s text-primaryA700'}>Đồng ý</Text>
          </LoadingBtn>
        </View>
      </View>
    </Animated.View>
  );
};

export default ConfirmScreen;
