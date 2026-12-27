import type { Station } from "../types/stationsTypes";

export const getStations = async (): Promise<Station[]> => {
const res = await fetch('https://raw.githubusercontent.com/prasenjit-27/Indian-Railway-Data/main/stations.json')

    if (!res.ok){
        throw new Error(`Failed to load stations (HTTP ${res.status})`)
    }

    return res.json()
}