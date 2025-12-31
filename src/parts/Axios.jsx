import axios from 'axios';

const Axios = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
   headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2OTE2NTMwMzZiMmNjYmU4ZmI4OGRhZTQ3M2VhN2M1OSIsIm5iZiI6MTc2NjY4MjU0NS45NjcsInN1YiI6IjY5NGQ2ZmIxYzljN2U1MGU5ODhlYjZjOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.GUz73f-muqZlJdYIFCVnIRLbnIkc-LOzSOGlpdumM2U'
  }
}
);
export default Axios;