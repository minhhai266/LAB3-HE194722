import React from "react";
import { Link, useParams } from "react-router-dom";
import { Container, Card, Button, Row, Col, Badge } from "react-bootstrap";
import imgs from "../datas/img1.jpg";

function StudentDetail({ students }) {
  const { id } = useParams();
  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <Container className="py-5 text-center">
        <h1 className="h4">Student not found</h1>
        <p className="text-muted">
          There is no student record matching ID "{id}".
        </p>
        <Button
          as={Link}
          to="/students"
          variant="success"
          className="mt-3 rounded-pill px-4"
        >
          Back to Student List
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Card>
        <Card.Body className="p-4">
          <Row className="align-items-center g-4">
            <Col xs={12} md={3} className="text-center">
              <img
                src={imgs}
                alt={student.name}
                width={110}
                height={110}
                className="rounded-circle border p-2 bg-light"
                style={{ objectFit: "contain" }}
              />
            </Col>
            <Col xs={12} md={9}>
              <h3 className="fw-bold mb-3">Student Details</h3>
              <div className="table-responsive">
                <table className="table table-bordered mb-3">
                  <tbody>
                    <tr>
                      <th style={{ width: "180px" }}>Student ID</th>
                      <td>{student.id}</td>
                    </tr>
                    <tr>
                      <th>Full Name</th>
                      <td>{student.name}</td>
                    </tr>
                    <tr>
                      <th>Major</th>
                      <td>
                        <Badge>{student.major}</Badge>
                      </td>
                    </tr>
                    <tr>
                      <th>GPA</th>
                      <td>{student.gpa.toFixed(2)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Button
                as={Link}
                to="/students"
                variant="outline-success"
                className="rounded-pill px-4"
              >
                Back to Student List
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default StudentDetail;
