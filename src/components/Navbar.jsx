import { useContext } from "react";
import {
  Container,
  Navbar as BsNavbar,
  Nav,
  Button,
} from "react-bootstrap";

import { FaGlobe } from "react-icons/fa";

import { Link } from "react-router-dom";
import { LanguageContext } from "../context/LanguageContext";

export default function Navbar() {
  const { language, toggleLanguage } = useContext(LanguageContext);

  const isArabic = language === "AR";

  return (
    <BsNavbar bg="white" className="shadow-sm">
      <Container>

        <BsNavbar.Brand
          as={Link}
          to="/"
          className="fw-bold"
        >
          SHOP
        </BsNavbar.Brand>

        <BsNavbar.Toggle />

        <BsNavbar.Collapse>
          <Nav className="mx-auto gap-3">

            <Nav.Link as={Link} to="/">
              {isArabic ? "الرئيسية" : "Home"}
            </Nav.Link>

            <Nav.Link as={Link} to="/products">
              {isArabic ? "المنتجات" : "Products"}
            </Nav.Link>

            <Nav.Link href="#">
              {isArabic ? "الدليل" : "Directory"}
            </Nav.Link>

            <Nav.Link href="#">
              {isArabic ? "التأجير" : "Leasing"}
            </Nav.Link>

            <Nav.Link href="#">
              {isArabic ? "الدعم" : "Support"}
            </Nav.Link>

          </Nav>

          <div className="d-flex align-items-center gap-2">

            <Button
              variant="light"
              onClick={toggleLanguage}
              className="language-btn d-flex align-items-center gap-2"
            >
              <FaGlobe />

              {language}
            </Button>

            <Button variant="dark">
              {isArabic ? "تسجيل الدخول" : "Sign in"}
            </Button>

          </div>

        </BsNavbar.Collapse>

      </Container>
    </BsNavbar>
  );
}