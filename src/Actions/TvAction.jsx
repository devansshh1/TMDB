import { SiMaas } from "react-icons/si";
import { loadtv } from "../Reducers/Tvslice";
export {removetv} from "../Reducers/Tvslice";
import axios from '../parts/Axios'

export const TvAction=(id)=>async(dispatch,getState)=>{
    try{
        const detail=await axios.get(`/tv/${id}`);
        const externalid=await axios.get(`/tv/${id}/external_ids`);
        const recommendations=await axios.get(`/tv/${id}/recommendations`);
        const translation=await axios.get(`/tv/${id}/translations`);
        const videos=await axios.get(`/tv/${id}/videos`);
        const similar=await axios.get(`/tv/${id}/similar`);
        const watchprovider=await axios.get(`/tv/${id}/watch/providers`);
       { /*const { data } = await axios.get(`/tv/${id}/season/${seasonNum}`);*/}
        // Dispatch to a new SeasonSlice or handle locally in the component
        let ultimate={ 
            detail:detail.data,
            externalid:externalid.data,
            recommendations:recommendations.data.results,
            translation:translation.data.translations.map(
                (i)=>i.english_name
            ),
            similar:similar.data.results,
            videos:videos.data.results.find((i)=>i.type==="Trailer"),
            watchprovider:watchprovider.data.results.IN,
        }
        dispatch(loadtv(ultimate));
    }
    catch(err){
        console.log(err)
   }

    };
    