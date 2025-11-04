import { NavLink } from "react-router";
import { routes } from "../../consts/route";

const Header = () => {
  return (
    <header>
      <nav>
        <ul>
          {routes.map((route, index) => (
            <li key={index}>
              <NavLink
                className={({ isActive }) => (isActive ? "active" : "")}
                to={route.path}
              >
                {route.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
export default Header;
