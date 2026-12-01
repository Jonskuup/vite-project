import {useEffect, useState} from 'react';
import {useLike} from '../hooks/apiHooks';

const Likes = ({media_id}) => {
  // Kaikkien tykkäysket
  const [likeCount, setLikeCount] = useState(0);

  // Kirjaantuneen käyttäjän omat tykkäykset (null tai olio)
  const [userLike, setUserLike] = useState(null);

  const {getLikeCountByMediaId, getUserLike, postLike, deleteLike} = useLike();
  const token = localStorage.getItem('token');

  // 3. Tykkäysnapin klikkaus
  const handleClick = async () => {
    if (!token) {
      return;
    }
    try {
      if (userLike) {
        // löytyy tykkäys niin se poistetaan
        await deleteLike(userLike.like_id, token);
        setUserLike(null);
      } else {
        // jos ei löydy niin se lisätään
        await postLike(media_id, token);
        // Haetaan käyttjän uusi tykkäys APIsta
        const response = await getUserLike(media_id, token);
        // Tallennetaan uusi tykkäys tilaan
        setUserLike(response);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // 1. Haetaan kaikkien tykkäysten määrä
  useEffect(() => {
    const getLikes = async () => {
      try {
        const response = await getLikeCountByMediaId(media_id);
        console.log(response);
        setLikeCount(response.count);
      } catch (error) {
        console.log(error.message);
      }
    };
    getLikes();
  }, [userLike, media_id]);

  // 2. Haetaan käyttäjän omat tykkäykset

  useEffect(() => {
    const fetchUserLikes = async () => {
      try {
        if (!token) {
          setUserLike(null);
          return;
        }

        const response = await getUserLike(media_id, token);
        console.log(response);
        setUserLike(response);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchUserLikes();
  }, [media_id]);

  return (
    <button
      onClick={handleClick}
      disabled={!token}
      className={`my-2.5 rounded-md p-2.5 text-white
        transition-all duration-300 hover:scale-105
        disabled:cursor-not-allowed disabled:opacity-50`}
    >
      {userLike ? 'tykätty' : 'EI tykäytty'} {likeCount}
    </button>
  );
};
export default Likes;
