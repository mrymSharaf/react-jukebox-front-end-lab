import axios from "axios"
const baseURL = import.meta.env.VITE_BACKEND_URL

const createTrack = async (data) => {
    try {
        const url = `${baseURL}/tracks/new`
        const response = await axios.post(url, data)
        return response
    } catch (error) {
        console.log(error)
    }
}

const deleteTrack = async (id) => {
    try {
        const url = `${baseURL}/tracks/${id}`
        const response = await axios.delete(url)
        return response
    } catch (error) {
        console.log(error)
    }
}

const updateTrack = async (id, data) => {
    try {
        const url = `${baseURL}/tracks/${id}`
        const response = await axios.put(url, data)
        return response
    } catch (error) {
        console.log(error)
    }
}

export {
    createTrack,
    deleteTrack,
    updateTrack
}