import React from "react";
import { Link } from "react-router-dom";
import students from "../datas/student";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import "./Home.css";

function Home() {
  const totalStudents = students.length;
  const totalSE = students.filter((student) => student.major === "SE").length;
  const totalBA = students.filter((student) => student.major === "BA").length;
  const totalMC = students.filter((student) => student.major === "MC").length;

  const stats = [
    { label: "Total Students", value: totalStudents },
    { label: "Software Engineering (SE)", value: totalSE },
    { label: "Business Admin (BA)", value: totalBA },
    { label: "Multimedia Comm (MC)", value: totalMC },
  ];

  return (
    <div className="home-page py-4">
      <Container>
        <div className="home-banner d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div>
            <h1 className="fw-bold mb-2">Student Management System</h1>
            <p className="text-muted mb-0">
              Browse student records, filter by major, and track academic
              performance.
            </p>
          </div>
        </div>
        <Row className="g-3 mb-4">
          {stats.map((item) => (
            <Col key={item.label} xs={12} sm={6} lg={3}>
              <Card className="stat-tile h-100">
                <Card.Body>
                  <label className="stat-tile-label mb-2">{item.label}</label>
                  <p className="stat-tile-value">{item.value}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Button
            as={Link}
            to="/students"
            variant="success"
            size="lg"
            className="rounded-pill px-4"
          >
            View Student List
          </Button>
        </div>
      </Container>
    </div>
  );
}

export default Home;
