const NowPlaying = ({ currentTrack }) => {
    if (!currentTrack) return
    return (
        <div
            style={
                {
                    width: "80%",
                    margin: "0 auto",
                }
            }>
            <h3 style={{ color: "#ff5900ff" }}>Now Playing:</h3>
            <p><span style={{ color: "#ff9900ff" }}>Title:</span> {currentTrack.title}</p>
            <p><span style={{ color: "#ff9900ff" }}>Artist:</span> {currentTrack.artist}</p>
        </div>
    )
}

export default NowPlaying
