import axios from "axios"
import { useState } from "react"

import TrackList from "./components/TrackList/TrackList"
import TrackForm from "./components/TrackForm/TrackForm"
import NowPlaying from "./components/NowPlaying/NowPlaying"


const App = () => {

  const [formIsShown, setFormIsShown] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(null)
  const [selectedTrack, setSelectedTrack] = useState(null)


  const handleShowFormClick = (selectedTrack) => {
    setFormIsShown(true)
    setSelectedTrack(selectedTrack)
  }

  const handlePlayTrack = (track) => {
    setCurrentTrack(track)
  }

  function handleEditTrack(track) {
    setSelectedTrack(track)
    setFormIsShown(true)
  }


  return (
    <>
      <button
        onClick={handleShowFormClick}
        style={{
          display: "block",
          margin: "0 auto",
          backgroundColor: "#e43b10ff"
        }}>
        Add New Track
      </button>

      {
        formIsShown
          ?
          <TrackForm
            setFormIsShown={setFormIsShown}
            selectedTrack={selectedTrack}
          />
          :
          <>
            <TrackList
              handleEditTrack={handleEditTrack}
              handlePlayTrack={handlePlayTrack}
            />
            <NowPlaying currentTrack={currentTrack} />
          </>
      }
    </>
  )
}

export default App
