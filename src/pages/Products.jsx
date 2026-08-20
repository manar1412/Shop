import { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import axiosInstance from "../api/axiosInstance";
import ProductCard from "../components/ProductCard";

export default function Products() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getProducts() {

    try {

      const response = await axiosInstance.get("/products");

      setProducts(response.data);

    } catch (error) {

      setError("Something went wrong");

    } finally {

      setLoading(false);

    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">

      <div className="text-center mb-5">

        <h1 className="fw-bold">
          Our Products
        </h1>

        <p className="text-muted">
          Discover our latest products
        </p>

      </div>

      <Row className="g-4">

        {products.map((product) => (

          <Col
            key={product.id}
            xs={12}
            sm={6}
            md={4}
            lg={4}
          >

            <ProductCard product={product} />

          </Col>

        ))}

      </Row>

    </Container>
  );
}