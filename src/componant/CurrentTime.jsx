import { useEffect, useState } from "react";

function CurrentTime() {
  const [timeShow, setTimeShow] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log("hi");
      setTimeShow(new Date());
    }, 1000);
    return () => {
      clearInterval(intervalId);
      console.log("cleanning");
    };
  }, []);

  return (
    <p className="fw-bold">
      This is current Time : {timeShow.toLocaleDateString()} -{" "}
      {timeShow.toLocaleTimeString()}
    </p>
  );
}
export default CurrentTime;
