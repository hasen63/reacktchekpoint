import logo from './logo.svg';
import './App.css';
import Navbar from 'react-bootstrap/Navbar';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

import 'bootstrap/dist/css/bootstrap.min.css';
function App() {
  return (
    <div className="App">
       <Navbar className="bg-body-tertiary justify-content-between">
      <Form inline>
        <InputGroup>
          <InputGroup.Text id="basic-addon1">@</InputGroup.Text>
          <Form.Control
            placeholder="Username"
            aria-label="Username"
            aria-describedby="basic-addon1"
          />
        </InputGroup>
      </Form>
      <Form inline>
        <Row>
          <Col xs="auto">
            <Form.Control
              type="text"
              placeholder="Search"
              className=" mr-sm-2"
            />
          </Col>
          <Col xs="auto">
            <Button type="submit">Submit</Button>
          </Col>
        </Row>
      </Form>
    </Navbar>
    <div id='chairgamming'>
     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://i.pinimg.com/1200x/03/88/38/0388389f5606d5757a28b44396e89b13.jpg" />
      <Card.Body>
        <Card.Title>chair gamming</Card.Title>
        <Card.Text>
         echris
        </Card.Text>
        <Button variant="buy">buy</Button>
      </Card.Body>
    </Card>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://i.pinimg.com/1200x/03/88/38/0388389f5606d5757a28b44396e89b13.jpg" />
      <Card.Body>
        <Card.Title>chair gamming</Card.Title>
        <Card.Text>
         echris
        </Card.Text>
        <Button variant="buy">buy</Button>
      </Card.Body>
    </Card>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://i.pinimg.com/1200x/03/88/38/0388389f5606d5757a28b44396e89b13.jpg" />
      <Card.Body>
        <Card.Title>chair gamming</Card.Title>
        <Card.Text>
         echris
        </Card.Text>
        <Button variant="buy">buy</Button>
      </Card.Body>
    </Card>
     </div>

  );
}

export default App;
