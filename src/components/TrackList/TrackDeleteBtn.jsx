import { deleteTrack } from '../../../lib/api'

const TrackDeleteBtn = ({ id, allTracks }) => {

    const handelDelete = async () => {
        await deleteTrack(id)
        allTracks()
    }

    return (
        <button type='submit' onClick={handelDelete}>Delete</button>
    )
}

export default TrackDeleteBtn
