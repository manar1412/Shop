import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Card className="product-card h-100">

      <div className="product-image">
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.title}
        />
      </div>

      <Card.Body className="d-flex flex-column">

        <Card.Title className="product-title">
          {product.title}
        </Card.Title>

        <Card.Text className="text-muted">
          ${product.price}
        </Card.Text>

        <Button
          as={Link}
          to={`/products/${product.id}`}
          variant="dark"
          className="mt-auto"
        >
          View Details
        </Button>

      </Card.Body>

    </Card>
  );
}