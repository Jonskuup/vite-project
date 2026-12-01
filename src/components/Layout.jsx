import {NavLink, Outlet} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';
import {useEffect} from 'react';

const Layout = () => {
  const {user, handleAutoLogin} = useUserContext();
  useEffect(() => {
    handleAutoLogin();
  }, []);

  const navLinkStyle = ({isActive}) =>
    `rounded-lg px-4 py-2 text-white transition-colors ${
      isActive ? 'bg-indigo-500' : 'hover:bg-gray-700'
    }`;

  return (
    <>
      <header>
        <h1>My super media app</h1>
        <nav className="bg-slate-900 p-4">
          <div>Hei {user?.username ?? 'vierailija'}!</div>
          <ul className="flex flex-col gap-2 sm:flex-row justify-end *:p-1">
            <li>
              <NavLink className={navLinkStyle} to="/">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink className={navLinkStyle} to="/demo">
                Demo
              </NavLink>
            </li>
            {user ? (
              <>
                <li>
                  <NavLink className={navLinkStyle} to="/profile">
                    Profile
                  </NavLink>
                </li>
                <li>
                  <NavLink className={navLinkStyle} to="/upload">
                    Upload
                  </NavLink>
                </li>
                <li>
                  <NavLink className={navLinkStyle} to="/logout">
                    Logout
                  </NavLink>
                </li>
              </>
            ) : (
              <li>
                <NavLink className={navLinkStyle} to="/login">
                  Login
                </NavLink>
              </li>
            )}
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
