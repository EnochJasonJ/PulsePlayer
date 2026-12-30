import { Pressable, Text, View } from "react-native";
import React, { Component } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";

export function SongControl({playing, isReady, previous, play, next}) {
  return (
    <View className="w-[82%] max-w-[310px]">
      <View className="flex flex-row items-center justify-between">
        <Pressable onPress={()=> isReady && previous()}>
          <Ionicons name="play-back-sharp" size={30} color="#ADADAD" />
        </Pressable>
        <Pressable onPress={()=> isReady && play()}>
          <Ionicons name={playing ? "pause" : "play"} size={30} color="#ADADAD" />
        </Pressable>
        <Pressable onPress={()=> isReady && next()}>
          <Ionicons name="play-forward-sharp" size={30} color="#ADADAD" />
        </Pressable>
      </View>
    </View>
  );
}

export default SongControl;
