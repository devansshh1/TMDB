import { loadpeople } from "../Reducers/Peopleslice";
export { removepeople } from "../Reducers/Peopleslice";
import axios from '../parts/Axios';

// Add 'category' as a parameter (default to "movie")
export const PeopleAction = (id, category = "person") => async (dispatch) => {
    category = category.toLowerCase(); 
    try {
        const detail = await axios.get(`/${category}/${id}`);
        const externalid = await axios.get(`/${category}/${id}/external_ids`);
        const combinedCredits = await axios.get(`person/${id}/combined_credits`);
        const tvcredits = await axios.get(`person/${id}/tv_credits`);
        const moviecredits = await axios.get(`person/${id}/movie_credits`);
        
        let ultimate = { 
            detail: detail.data,
            externalid: externalid.data,
            combinedCredits: combinedCredits.data,
            tvcredits: tvcredits.data,
            moviecredits: moviecredits.data,
        }
        dispatch(loadpeople(ultimate));
    }
    catch (err) {
        console.log("peopleAction Error:", err.response?.status, err.message);
    }
};
