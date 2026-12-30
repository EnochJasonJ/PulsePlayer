import React, { useState, useEffect } from "react";
import "./global.css";
import { SafeAreaView, Text, Button } from "react-native";
import { CoverArt } from "./src/components/CoverArt";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { SongDetails } from "./src/components/SongDetails";
import {SliderBar} from "./src/components/SliderBar";
import Slider from "@react-native-community/slider";
import { SongControl } from "./src/components/SongControl";
import { StatusBar } from "expo-status-bar";
import TrackPlayer, { useActiveTrack, useIsPlaying } from "react-native-track-player";
import {setupPlayer} from "./src/services/setupPlayer";
import {SAMPLE_TRACKS} from "./src/data/tracks";


export default function App(): React.JSX.Element {
  const activeTrack = useActiveTrack();
  const {playing} = useIsPlaying();
  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    async function init() {
      const ready = await setupPlayer();
      if(!ready) return;
      await TrackPlayer.reset();
      await TrackPlayer.add(SAMPLE_TRACKS);
      setIsReady(true);
    }
    init();
  },[]);
  const togglePlayback = () => {
    if(!isReady) return;
    if(playing){
      TrackPlayer.pause();
    }
    else{
      TrackPlayer.play();
      
    }
  };
  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 items-center justify-center bg-[#1A1A1A]">
        <CoverArt uri={typeof activeTrack?.artwork === "string" ? activeTrack.artwork : SAMPLE_TRACKS[0].artwork?.toString() ?? ""} />
        <SongDetails song_name={activeTrack?.title ?? "Unknown Song"} artist_name={activeTrack?.artist ?? "Unknown Artist"} />
        <SliderBar />
        <SongControl playing={playing} isReady={isReady} previous={TrackPlayer.skipToPrevious} play={togglePlayback} next={TrackPlayer.skipToNext} />
      </SafeAreaView>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
