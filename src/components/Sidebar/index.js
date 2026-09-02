import { Link, NavLink } from 'react-router-dom'
import './index.scss';
import LogoS from '../../assets/images/mylogo.png'
import LogoSubtitle from '../../assets/images/logo_sub.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faHome, faUser } from '@fortawesome/free-solid-svg-icons'

const Sidebar = () => (
    <div className='nav-bar'>
        <Link className ='logo' to='/'>
            <img src={LogoS} alt="logo" />
            <div className='text-container'> <> <span>Hunter Potter</span></></div>
        </Link>
        <nav>
                <NavLink exact="true" activeclassname='active' to="/">
                    <FontAwesomeIcon icon={faHome} color="#d2d227" />
                </NavLink>
                <NavLink exact="true" activeclassname='active' to="/">
                    <FontAwesomeIcon icon={faUser} color="#4d4d43" />
                </NavLink>
                <NavLink exact="true" activeclassname='active' to="/">
                    <FontAwesomeIcon icon={faEnvelope} color="#4d4d43" />
                </NavLink>
        </nav>
    </div>
)

export default Sidebar