import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";

import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Badge,
} from "react-bootstrap";

import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

export default function ProductDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  async function getProductDetails() {
    try {
      const response = await axiosInstance.get(`/products/${id}`);

      setProduct(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProductDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="loading">
        <Spinner animation="border" />
      </div>
    );
  }

  if (!product) {
    return (
      <Container className="py-5">
        <h3>Product Not Found</h3>
      </Container>
    );
  }

  return (
    <Container className="py-5">

      <Button
        variant="outline-dark"
        className="mb-4"
        onClick={() => navigate(-1)}
      >
        ← Back
      </Button>

      <Card className="details-card border-0 shadow-sm">

        <Row className="g-0 align-items-center">

          <Col md={6} className="details-image-container">

            <img
              src={product.image}
              alt={product.title}
              className="details-image"
            />

          </Col>

          <Col md={6}>

            <Card.Body className="p-4 p-lg-5">

              <Badge bg="dark" className="mb-3">
                {product.category}
              </Badge>

              <h1 className="fw-bold mb-3">
                {product.title}
              </h1>

              <h3 className="text-warning mb-3">
                ${product.price}
              </h3>

              <p className="text-muted">
                {product.description}
              </p>

              {/* Rating */}
              <div className="mb-4 d-flex align-items-center gap-2">

                <strong>
                  Rating:
                </strong>

                <FaStar className="text-warning" />

                <strong>
                  {product.rating?.rate}
                </strong>

                <span className="text-muted">
                  ({product.rating?.count} reviews)
                </span>

              </div>

              <Button
                variant="dark"
                size="lg"
                className="me-2"
              >
                Add To Cart
              </Button>

              <Button
                variant="outline-dark"
                size="lg"
                onClick={() => navigate("/products")}
              >
                Continue Shopping
              </Button>

            </Card.Body>

          </Col>

        </Row>

      </Card>

    </Container>
  );
}