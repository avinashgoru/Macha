import { NavLink } from 'react-router-dom';
import { NAVIGATION_LINKS } from '../../../data/navigation';

export default function NavigationLinks() {
  return (
    <ul className="nav-links flex gap-4 items-center">
      {NAVIGATION_LINKS.map((link) => (
        <li key={link.id}>
          <NavLink 
            to={link.path}
            className={({ isActive }) => 
              `nav-link ${isActive ? 'nav-link-active' : ''}`
            }
          >
            {link.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
