import { loadmovie } from "../Reducers/Movieslice";
export { removemovie } from "../Reducers/Movieslice";
import axios from '../parts/Axios';

// Add 'category' as a parameter (default to "movie")
export const MovieAction = (id, category = "movie") => async (dispatch) => {
    category = category.toLowerCase(); // ✅ force lowercase
    try {
        const detail = await axios.get(`/${category}/${id}`);
        const externalid = await axios.get(`/${category}/${id}/external_ids`);
        const recommendations = await axios.get(`/${category}/${id}/recommendations`);
        const translation = await axios.get(`/${category}/${id}/translations`);
        const videos = await axios.get(`/${category}/${id}/videos`);
        const similar = await axios.get(`/${category}/${id}/similar`);
        const watchprovider = await axios.get(`/${category}/${id}/watch/providers`);
        
        let ultimate = { 
            detail: detail.data,
            externalid: externalid.data,
            recommendations: recommendations.data.results,
            translation: translation.data.translations.map((i) => i.english_name),
            similar: similar.data.results,
            videos: videos.data.results.find((i) => i.type === "Trailer"),
            watchprovider: watchprovider.data.results.IN || null,
        }
        dispatch(loadmovie(ultimate));
    }
    catch (err) {
        console.log("MovieAction Error:", err.response?.status, err.message);
    }
};
