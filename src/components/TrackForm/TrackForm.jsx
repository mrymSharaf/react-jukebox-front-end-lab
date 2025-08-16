import axios from 'axios'
import { useState, useEffect } from 'react'
import { createTrack, updateTrack } from "../../../lib/api"

const TrackForm = ({ setFormIsShown, selectedTrack }) => {

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        title: '',
        artist: ''
    })

    const editInitalState = (selectedTrack) => {
        if (!selectedTrack) {
            return {
                title: '',
                artist: ''
            }
        }
        return (
            {
                _id: selectedTrack._id,
                title: selectedTrack.title || '',
                artist: selectedTrack.artist || ''
            }
        )
    }

    useEffect(() => {
        setFormData(editInitalState(selectedTrack))
    }, [selectedTrack])

    const handleChange = (event) => {
        setFormData({ ...formData, [event.target.name]: event.target.value })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        if (isSubmitting) return
        setIsSubmitting(true)

        const TrackId = formData._id
        const data = { title: formData.title, artist: formData.artist }
        let response
        if (TrackId) {
            response = await updateTrack(TrackId, data)
        } else {
            response = await createTrack(data)
        }


        if ((TrackId && response.status === 200) || (!TrackId && response.status === 201)) {
            setFormIsShown(false)
        }

    }

    return (
        <>
            <div>
                <form onSubmit={handleSubmit}>
                    <h1>{formData._id ? 'Edit Track' : 'Add Track'}</h1>

                    <label htmlFor="title">Song Title</label>
                    <input
                        value={formData.title}
                        onChange={handleChange}
                        id='title'
                        name='title'
                    />

                    <label htmlFor="artist">Artist</label>
                    <input
                        value={formData.artist}
                        onChange={handleChange}
                        id='artist'
                        name='artist'
                    />

                    <button type="submit"> {formData._id ? 'Save' : 'Add Track'}</button>

                </form>
            </div>

        </>
    )
}

export default TrackForm
