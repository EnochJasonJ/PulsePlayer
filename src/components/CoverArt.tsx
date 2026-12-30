import React from "react";
import {View, Image} from "react-native";

type CoverArtProps = {
    uri: string;
}

export function CoverArt({uri}: CoverArtProps){
    return(
        <View className="aspect-square w-[82%] max-w-[310px] overflow-hidden rounded-[26px] bg-[#262626] shadow-2xl mb-20">
            <Image source={{uri}}
            className="h-full w-full object-cover"
            resizeMode="cover"
            />
        </View>
    )
}