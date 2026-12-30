import TrackPlayer, {AppKilledPlaybackBehavior, Capability} from "react-native-track-player";
import {AppState} from "react-native";

function waitForForeground(): Promise<void> {
    if(AppState.currentState === "active") return Promise.resolve();
    return new Promise((resolve) => {
        const subscription = AppState.addEventListener("change", (nextState) => {
            if(nextState === "active"){
                subscription.remove();
                resolve();
            }
        })
    })
}

export async function setupPlayer(): Promise<boolean> {
    try {
        await TrackPlayer.getActiveTrackIndex();
        return true;
    }
    catch {
        await waitForForeground();
        await TrackPlayer.setupPlayer();
        await TrackPlayer.updateOptions({
            android: {
                appKilledPlaybackBehavior: AppKilledPlaybackBehavior.ContinuePlayback,
            },
            capabilities: [
                Capability.Play,
                Capability.Pause,
                Capability.SkipToNext,
                Capability.SkipToPrevious,
                Capability.SeekTo
            ],
            compactCapabilities: [
                Capability.Play,
                Capability.Pause,
                Capability.SkipToNext,
                Capability.SkipToPrevious
            ],
        });
        return true;
    }
}