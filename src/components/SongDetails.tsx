import { Text, View } from 'react-native'
import React, { Component } from 'react'
import Entypo from '@expo/vector-icons/Entypo';

export function SongDetails ({song_name, artist_name}) {

    return (
      <View className="mb-10 flex flex-row items-center justify-between w-[82%] max-w-[310px]">
        <View className="flex flex-col items-start justify-between gap-[5px]">
            <Text className="text-[#ADADAD] text-[15px] font-bold">{song_name}</Text>
            <Text className="text-[#767676] text-[15px]">{artist_name}</Text>
        </View>
        <View className="flex flex-row items-center justify-center gap-[10px]">
            <View className="bg-[#141414] w-[30px] h-[30px] flex items-center justify-center rounded-full">
                <Entypo name="star" size={20} color="#ADADAD" />
            </View>
            <View className="bg-[#141414] w-[30px] h-[30px] flex items-center justify-center rounded-full">
                <Entypo name="dots-three-vertical" size={20} color="#ADADAD" />
            </View>
        </View>
      </View>
    )
  }


export default SongDetails