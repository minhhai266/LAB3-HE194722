import React from "react";
import { Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";
import imgs from "../datas/img1.jpg";
function StudentCard({ id, name, major, gpa }) {
  return (
    <Card className="h-100 border-1">
      <Card.Body className="d-flex flex-column text-center">
        <img
          src={imgs}
          alt={name}
          width={72}
          height={72}
          className="rounded-circle border mx-auto mb-3 p-1 bg-light"
          style={{ objectFit: "contain" }}
        />
        <div className="text-muted small">{id}</div>
        <div className="fw-bold mb-2">{name}</div>
        <div className="d-flex justify-content-center align-items-center gap-2 mb-3">
          <span className="small">{major}</span>
          <span className="small fw-semibold">GPA: {gpa.toFixed(2)}</span>
        </div>

        <div className="d-flex gap-2 mt-auto">
          <Button
            as={Link}
            to={`/student/${id}`}
            variant="success"
            size="sm"
            className="w-100 rounded-pill"
          >
            Details
          </Button>
          <Button
            variant="outline-success"
            size="sm"
            className="w-100 rounded-pill"
          >
            Favorite
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default StudentCard;
