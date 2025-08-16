import { useEffect, useState } from "react"
import { ScaleLoader } from "react-spinners"

import axios from "axios"
import TrackDeleteBtn from "./TrackDeleteBtn"
import TrackUpdateBtn from "./TrackUpdateBtn"
import TrackPlayBtn from "./TrackPlayBtn"

const TrackList = ({ handlePlayTrack, handleEditTrack }) => {
    const baseUrl = import.meta.env.VITE_BACKEND_URL
    const [tracks, setTracks] = useState([])

    const allTracks = async () => {
        const response = await axios.get(`${baseUrl}/tracks`)
        setTracks(response.data)
    }

    useEffect(() => {
        allTracks()
    }, [])

    return (
        <>
            <h2 style={{ textAlign: "center" }}>Track List</h2>
            <div>
                <div>
                    {
                        tracks.length
                            ?
                            tracks.map((track, index) => (
                                <>
                                    <ul style={{ listStyle: 'none' }}>

                                        <li key={index} style={{ paddingBottom: "9px" }}>
                                            {track.title} by <span style={{ color: "#ff5900ff" }}>{track.artist}</span>

                                            <div style={{
                                                display: "flex",
                                                flexDirection: "row",
                                                gap: "10px",
                                                marginTop: "10px"
                                            }}>
                                                <TrackDeleteBtn
                                                    id={track._id}
                                                    allTracks={allTracks}
                                                />
                                                <TrackUpdateBtn
                                                    handleEditTrack={() => handleEditTrack(track)}
                                                />
                                                <TrackPlayBtn
                                                    track={track}
                                                    handlePlayTrack={handlePlayTrack}
                                                />
                                            </div>
                                        </li>
                                    </ul>
                                </>
                            ))
                            :
                            <ScaleLoader color="#ff5900ff" />
                    }
                </div>
            </div>
        </>
    )
}

export default TrackList
