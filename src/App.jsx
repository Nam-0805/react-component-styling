import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button variant="primary">Primary Button</Button>{" "}
        <Button variant="secondary">Secondary Button</Button>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert variant="success">บันทึกข้อมูลเรียบร้อยแล้ว</Alert>
        <Alert variant="info">มีข้อมูลใหม่ให้คุณตรวจสอบ</Alert>
        <Alert variant="warning">โปรดตรวจสอบข้อมูลก่อนดำเนินการต่อ</Alert>
        <Alert variant="error">เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง</Alert>
      </div>
    </div>
  );
}

export default App;
