import { useState } from "react";

const SeatSelection = ({ onSeatSelect, selectedSeat }) => {
  const rows = ["A", "B", "C", "D", "E", "F"];
  const cols = Array.from({ length: 8 }, (_, i) => i + 1);

  const generateSeatId = (row, col) => `${row}${col}`;

  const handleSeatClick = (seatId) => {
    if (selectedSeat === seatId) {
      onSeatSelect("");
    } else {
      onSeatSelect(seatId);
    }
  };

  const bookedSeats = ["A1", "A2", "B5", "C3"];

  return (
    <div className="card p-3">
      <h6 className="card-title mb-3">Select Seat</h6>

      <div className="d-flex flex-column align-items-center gap-2">
        {rows.map((row) => (
          <div key={row} className="d-flex align-items-center gap-2">
            <span
              style={{
                width: "20px",
                fontWeight: "bold",
                textAlign: "center",
                fontSize: "12px",
              }}
            >
              {row}
            </span>
            <div className="d-flex gap-1">
              {cols.map((col) => {
                const seatId = generateSeatId(row, col);
                const isBooked = bookedSeats.includes(seatId);
                const isSelected = selectedSeat === seatId;

                return (
                  <button
                    key={seatId}
                    className={`btn ${
                      isBooked
                        ? "btn-secondary disabled"
                        : isSelected
                        ? "btn-success"
                        : "btn-outline-success"
                    }`}
                    onClick={() => !isBooked && handleSeatClick(seatId)}
                    disabled={isBooked}
                    title={seatId}
                    style={{
                      width: "32px",
                      height: "32px",
                      padding: "0",
                      fontSize: "11px",
                      fontWeight: "bold",
                      lineHeight: "1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {col}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {selectedSeat && (
        <p className="mt-3 mb-0 text-center">
          <span className="badge bg-success">Seat: {selectedSeat}</span>
        </p>
      )}
    </div>
  );
};

export default SeatSelection;
