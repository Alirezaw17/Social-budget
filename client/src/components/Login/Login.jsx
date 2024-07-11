import { Button, Col, Form, Row } from "react-bootstrap";
import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

export const Login = (props) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (props.login) {
      props.login(username, password);
    }
  };
  useEffect(() => {
    if (props.user) {
      navigate("/");
    }
  }, [props.user, navigate]);

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <>
      <div className="login">
        <Row>
          <Col md={8} className="mx-auto mt-4">
            <h1 className="text-center font-weight-bold">Login</h1>
            <Form
              onSubmit={handleSubmit}
              className="d-flex justify-content-center"
            >
              <div style={{ width: "500px" }}>
                <Form.Group>
                  <Form.Label>Username</Form.Label>
                  <Form.Control
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </Form.Group>
                <Form.Group controlId="formBasicPassword" className="mt-2">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                </Form.Group>
                <div className="text-danger">{props.errorMessage}</div>

                <Button type="submit" className="mt-2 w-100">
                  Login
                </Button>
              </div>
            </Form>
          </Col>
        </Row>
      </div>
    </>
  );
};
Login.propTypes = {
  login: PropTypes.func.isRequired,
  errorMessage: PropTypes.string,
  user: PropTypes.object,
};
