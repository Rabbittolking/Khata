import { useState } from "react";
import { auth } from "../lib/firebase";

import {
  RecaptchaVerifier,
  signInWithPhoneNumber
} from "firebase/auth";

export default function Login() {
  const [phone, setPhone] = useState("");

  const sendOTP = async () => {
    try {

      window.recaptchaVerifier =
        new RecaptchaVerifier(
          auth,
          "recaptcha-container",
          {
            size: "invisible"
          }
        );

      const appVerifier =
        window.recaptchaVerifier;

      const confirmationResult =
        await signInWithPhoneNumber(
          auth,
          phone,
          appVerifier
        );

      window.confirmationResult =
        confirmationResult;

      alert("OTP Sent");

    } catch (err) {
      console.log(err);
      alert("OTP Failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>

      <h2>Mobile Login</h2>

      <input
        type="text"
        placeholder="+919876543210"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      <br /><br />

      <button onClick={sendOTP}>
        Send OTP
      </button>

      <div id="recaptcha-container"></div>

    </div>
  );
}
