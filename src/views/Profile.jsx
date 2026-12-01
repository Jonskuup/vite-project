import {useEffect, useState} from 'react';
import {useUser} from '../hooks/apiHooks';

const Profile = () => {
  const [user, setUser] = useState({});
  const {getUserByToken} = useUser();

  useEffect(() => {
    const getUserInfo = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        console.log('token not found');
        return;
      }
      try {
        const user = await getUserByToken(token);
        console.log('profile user', user);
        setUser(user);
      } catch (error) {
        console.error(error.message);
      }
    };
    getUserInfo();
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-2xl font-bold text-indigo-300">{user.username}</h2>

      <div className="w-full max-w-sm rounded-2xl bg-amber-50 p-6 text-black shadow-lg">
        <ul className="space-y-3">
          <li>
            <strong>Registered:</strong> {user.created_at}
          </li>
          <li>
            <strong>Email:</strong> {user.email}
          </li>
          <li>
            <strong>User level:</strong> {user.level_name}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Profile;
