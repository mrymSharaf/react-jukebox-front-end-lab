const TrackPlayBtn = ({ track, handlePlayTrack }) => {

    const handelClick = () => {
        handlePlayTrack(track)
    }

    return (
        <button onClick={handelClick} type='submit'>Play</button>
    )
}

export default TrackPlayBtn
