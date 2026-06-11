import { useState } from "react";

export default function OTPVerify() {

  const [otp, setOtp] = useState("");

  const verifyOTP = async () => {

    try {

      const result =
        await window.confirmationResult.confirm(otp);

      if (result.user) {

        alert("Login Success");

        window.location.href = "/";

      }

    } catch (err) {

      alert("Wrong OTP");

    }
  };

  return (
    <div style={{ padding: 20 }}>

      <h2>Verify OTP</h2>

      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) =>
          setOtp(e.target.value)
        }
      />

      <br /><br />

      <button onClick={verifyOTP}>
        Verify OTP
      </button>

    </div>
  );
}
