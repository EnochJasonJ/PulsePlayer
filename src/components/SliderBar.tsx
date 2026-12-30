import { Text, View, Pressable, GestureResponderEvent } from "react-native";
import React, { useState } from "react";
import TrackPlayer, {useProgress} from "react-native-track-player";


function formatTime(seconds: number): string{
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export function SliderBar() {
  const {position, duration} = useProgress();
  const [barWidth, setBarWidth] = useState(0);
  const progress = duration > 0 ? Math.min(position / duration , 1) : 0;
  const remaining = Math.max(duration - position , 0);
  const handleSeek = (event: GestureResponderEvent) => {
    if(barWidth <= 0 || duration <= 0) return;
    const touchX = event.nativeEvent.locationX;
    const ratio = Math.max(0, Math.min(touchX / barWidth,1));
    TrackPlayer.seekTo(ratio * duration);
  };
  return (
    <View className="w-[82%] max-w-[310px] my-5">
      <Pressable
      onPress={handleSeek}
      onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
      className="relative w-full h-6 justify-center">
        <View className="w-full bg-[#141414] h-2 rounded-full" />
        <View className="absolute left-0 bg-[#2e2e2e] h-2 rounded-full"
        style={{width: `${progress * 100}%`}}
        />
      </Pressable>
      <View className="flex flex-row items-center justify-between mt-2">
        <Text className="text-[#767676] text-[12px]">{formatTime(position)}</Text>
        <Text className="text-[#767676] tracking-widest bg-[#767676]/25 px-2 py-1 rounded-full text-[12px]">Lossless</Text>
        <Text className="text-[#767676] text-[12px]">-{formatTime(remaining)}</Text>
      </View>
    </View>
  );
}

export default SliderBar;
