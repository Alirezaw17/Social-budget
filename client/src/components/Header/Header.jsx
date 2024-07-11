import PropTypes from "prop-types";
import { useEffect } from "react";
import { Button, Dropdown } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
export const Header = (props) => {
  const location = useLocation();
  const navigate = useNavigate();
  const handleLogout = () => {
    props.onLogout();
  };
  useEffect(() => {
    if (!props.user) {
      props.getUser();
    }
  });
  return (
    <>
      {location.pathname !== "/login" && (
        <header
          className="d-flex justify-content-between p-2"
          style={{ borderBottom: "1px solid gray" }}
        >
          <h1 onClick={() => navigate("/")}>Budget Management </h1>
          {props.user ? (
            <div>
              <Dropdown>
                <Dropdown.Toggle variant="success" id="dropdown-basic">
                  {props.user.username}
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => handleLogout()}>
                    {" "}
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          ) : (
            <div>
              <Button onClick={() => navigate("/login")}>Login</Button>
            </div>
          )}
        </header>
      )}
    </>
  );
};

Header.propTypes = {
  user: PropTypes.object,
  onLogout: PropTypes.func.isRequired,
  getUser: PropTypes.func.isRequired,
};
