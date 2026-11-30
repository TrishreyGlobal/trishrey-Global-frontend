import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

interface MyServiceCardProps {
  title: string;
  description: string;
  imageUrl: string;
  buttonText: string;
  buttonLink: string;
}

function MyServiceCard(props: MyServiceCardProps) {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={props.imageUrl} />
      <Card.Body>
        <Card.Title>{props.title}</Card.Title>
        <Card.Text>
          {props.description}
        </Card.Text>
        <Button variant="primary" href={props.buttonLink}>
          {props.buttonText}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MyServiceCard;