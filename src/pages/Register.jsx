import { useEffect, useRef, useState } from "react";
import axios from "axios";

function Register() {

  const tamilNaduDistricts = [
    "Ariyalur",
    "Chengalpattu",
    "Chennai",
    "Coimbatore",
    "Cuddalore",
    "Dharmapuri",
    "Dindigul",
    "Erode",
    "Kallakurichi",
    "Kancheepuram",
    "Karur",
    "Krishnagiri",
    "Madurai",
    "Mayiladuthurai",
    "Nagapattinam",
    "Namakkal",
    "Nilgiris",
    "Perambalur",
    "Pudukkottai",
    "Ramanathapuram",
    "Ranipet",
    "Salem",
    "Sivagangai",
    "Tenkasi",
    "Thanjavur",
    "Theni",
    "Thoothukudi",
    "Tiruchirappalli",
    "Tirunelveli",
    "Tirupathur",
    "Tiruppur",
    "Tiruvallur",
    "Tiruvannamalai",
    "Tiruvarur",
    "Vellore",
    "Viluppuram",
    "Virudhunagar"
  ];

  const canvasRef = useRef(null);

  const [captchaInput, setCaptchaInput] =
    useState("");

  const [captchaAnswer, setCaptchaAnswer] =
    useState(0);

  const [otpSent, setOtpSent] =
    useState(false);

  const [otp, setOtp] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword
  ] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    initial: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    district: "",
    language: ""
  });

  useEffect(() => {

    generateCaptcha();

  }, []);

  const generateCaptcha = () => {

    const first =
      Math.floor(Math.random() * 30) + 10;

    const second =
      Math.floor(Math.random() * 20) + 10;

    setCaptchaAnswer(first + second);

    const canvas = canvasRef.current;

    const ctx = canvas.getContext("2d");

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    // background

    ctx.fillStyle = "#f7f1e8";

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    // paper texture

    for (let i = 0; i < 500; i++) {

      ctx.fillStyle =
        `rgba(0,0,0,${Math.random() * 0.03})`;

      ctx.fillRect(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        1,
        1
      );
    }

    // noise lines

    for (let i = 0; i < 10; i++) {

      ctx.beginPath();

      ctx.moveTo(
        Math.random() * canvas.width,
        Math.random() * canvas.height
      );

      ctx.lineTo(
        Math.random() * canvas.width,
        Math.random() * canvas.height
      );

      ctx.strokeStyle =
        `rgba(
          ${Math.random() * 255},
          ${Math.random() * 255},
          ${Math.random() * 255},
          0.2
        )`;

      ctx.stroke();
    }

    const captchaText =
      `${first} + ${second} = ?`;

    let x = 25;

    for (let char of captchaText) {

      const colors = [
        "#2563eb",
        "#16a34a",
        "#dc2626",
        "#9333ea",
        "#ea580c",
        "#db2777"
      ];

      const randomColor =
        colors[
          Math.floor(
            Math.random() * colors.length
          )
        ];

      const angle =
        (Math.random() - 0.5) * 0.5;

      ctx.save();

      ctx.translate(x, 42);

      ctx.rotate(angle);

      ctx.font =
        "bold 34px Comic Sans MS";

      ctx.fillStyle = randomColor;

      ctx.fillText(char, 0, 0);

      ctx.restore();

      x += 28;
    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });

  };

  const handleRegister = async (e) => {

    e.preventDefault();

    if (
      formData.password
      !==
      formData.confirmPassword
    ) {

      alert(
        "Passwords do not match"
      );

      return;
    }

    if (
      parseInt(captchaInput)
      !==
      captchaAnswer
    ) {

      alert(
        "Captcha incorrect"
      );

      generateCaptcha();

      return;
    }

    try {

      await axios.post(
        "http://localhost:8080/api/users/send-otp",
        formData
      );

      setOtpSent(true);

      alert(
        "OTP sent to your email"
      );

    } catch (error) {

      console.error(error);

      alert(
        "Failed to send OTP"
      );

    }
  };

  const verifyOtp = async () => {

    try {

      await axios.post(
        "http://localhost:8080/api/users/verify-otp",
        {
          email: formData.email,
          otp: otp,
          ...formData
        }
      );

      alert(
        "Account Created Successfully"
      );

    } catch (error) {

      console.error(error);

      alert("Invalid OTP");

    }
  };

  return (

    <div
      className="container-fluid"
      style={{
        minHeight: "100vh",
        background: "#edf2f7",
        padding: "15px"
      }}
    >

      <div
        className="row shadow-lg"
        style={{
          borderRadius: "18px",
          overflow: "hidden",
          backgroundColor: "white"
        }}
      >

        {/* LEFT SIDE */}

        <div
          className="col-lg-4 d-flex flex-column justify-content-center align-items-center text-center"
          style={{
            background:
              "linear-gradient(180deg,#eef4ff,#dbe8ff,#2563eb)",
            minHeight: "95vh",
            padding: "35px",
            position: "relative",
            overflow: "hidden"
          }}
        >

          {/* BUILDING BACKGROUND */}

          <img
            src="/bg-building.png"
            alt="building"
            style={{
              position: "absolute",
              bottom: "120px",
              left: "0",
              width: "100%",
              opacity: "0.12",
              objectFit: "cover",
              zIndex: "0"
            }}
          />

          {/* BLUE WAVES */}

          <div
            style={{
              position: "absolute",
              bottom: "-80px",
              left: "-50px",
              width: "120%",
              height: "250px",
              background:
                "rgba(37,99,235,0.25)",
              borderRadius: "50%",
              zIndex: "1"
            }}
          />

          <div
            style={{
              position: "absolute",
              bottom: "-120px",
              left: "-50px",
              width: "120%",
              height: "250px",
              background:
                "rgba(37,99,235,0.45)",
              borderRadius: "50%",
              zIndex: "1"
            }}
          />

          {/* LOGO */}

          <img
            src="/logo.png"
            alt="logo"
            style={{
              width: "90px",
              marginBottom: "15px",
              position: "relative",
              zIndex: "2"
            }}
          />

          {/* TITLE */}

          <h1
            style={{
              color: "#0f2f7f",
              fontWeight: "700",
              lineHeight: "1.4",
              fontSize: "42px",
              position: "relative",
              zIndex: "2"
            }}
          >
            TN Government
            <br />
            Alert System
          </h1>

          {/* LINE */}

          <div
            style={{
              width: "90px",
              height: "4px",
              backgroundColor: "#2563eb",
              borderRadius: "10px",
              marginTop: "12px",
              marginBottom: "20px",
              position: "relative",
              zIndex: "2"
            }}
          />

          {/* TEXT */}

          <p
            style={{
              color: "#1e293b",
              fontSize: "17px",
              maxWidth: "280px",
              lineHeight: "1.8",
              position: "relative",
              zIndex: "2"
            }}
          >
            Stay informed with the latest
            government notifications and
            important updates.
          </p>

          {/* MOBILE IMAGE */}

          <img
            src="/mobile.png"
            alt="mobile"
            style={{
              width: "260px",
              marginTop: "20px",
              position: "relative",
              zIndex: "2"
            }}
          />

        </div>

        {/* RIGHT SIDE */}

        <div
          className="col-lg-8 d-flex justify-content-center align-items-center"
          style={{
            padding: "35px"
          }}
        >

          <div
            style={{
              width: "100%",
              maxWidth: "850px"
            }}
          >

            {/* HEADER */}

            <div className="text-center mb-4">

              <h1
                style={{
                  color: "#173a8a",
                  fontWeight: "700",
                  fontSize: "42px"
                }}
              >
                Create Your Account
              </h1>

              <p
                style={{
                  color: "#64748b",
                  fontSize: "16px"
                }}
              >
                Please fill in the details to register
              </p>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleRegister}
            >

              <div className="row">

                {/* FIRST NAME */}

                <div className="col-md-8 mb-3">

                  <label
                    className="mb-2 fw-semibold"
                    style={{
                      fontSize: "15px"
                    }}
                  >
                    First Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter first name"
                    name="firstName"
                    onChange={handleChange}
                    style={{
                      height: "50px",
                      borderRadius: "10px",
                      fontSize: "15px"
                    }}
                  />

                </div>

                {/* INITIAL */}

                <div className="col-md-4 mb-3">

                  <label
                    className="mb-2 fw-semibold"
                    style={{
                      fontSize: "15px"
                    }}
                  >
                    Initial
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="K"
                    name="initial"
                    onChange={handleChange}
                    style={{
                      height: "50px",
                      borderRadius: "10px",
                      fontSize: "15px"
                    }}
                  />

                </div>

                {/* PHONE */}

                <div className="col-md-6 mb-3">

                  <label
                    className="mb-2 fw-semibold"
                    style={{
                      fontSize: "15px"
                    }}
                  >
                    Phone Number
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter phone number"
                    name="phone"
                    onChange={handleChange}
                    style={{
                      height: "50px",
                      borderRadius: "10px",
                      fontSize: "15px"
                    }}
                  />

                </div>

                {/* EMAIL */}

                <div className="col-md-6 mb-3">

                  <label
                    className="mb-2 fw-semibold"
                    style={{
                      fontSize: "15px"
                    }}
                  >
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter email"
                    name="email"
                    onChange={handleChange}
                    style={{
                      height: "50px",
                      borderRadius: "10px",
                      fontSize: "15px"
                    }}
                  />

                </div>

                {/* PASSWORD */}

                <div className="col-md-6 mb-3">

                  <label
                    className="mb-2 fw-semibold"
                    style={{
                      fontSize: "15px"
                    }}
                  >
                    Password
                  </label>

                  <div
                    className="position-relative"
                  >

                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      className="form-control"
                      placeholder="Enter password"
                      name="password"
                      onChange={handleChange}
                      style={{
                        height: "50px",
                        borderRadius: "10px",
                        fontSize: "15px"
                      }}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(
                          !showPassword
                        )
                      }
                      style={{
                        position: "absolute",
                        right: "12px",
                        top: "10px",
                        border: "none",
                        background: "none"
                      }}
                    >
                      👁
                    </button>

                  </div>

                </div>

                {/* CONFIRM PASSWORD */}

                <div className="col-md-6 mb-3">

                  <label
                    className="mb-2 fw-semibold"
                    style={{
                      fontSize: "15px"
                    }}
                  >
                    Confirm Password
                  </label>

                  <div
                    className="position-relative"
                  >

                    <input
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      className="form-control"
                      placeholder="Confirm password"
                      name="confirmPassword"
                      onChange={handleChange}
                      style={{
                        height: "50px",
                        borderRadius: "10px",
                        fontSize: "15px"
                      }}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(
                          !showConfirmPassword
                        )
                      }
                      style={{
                        position: "absolute",
                        right: "12px",
                        top: "10px",
                        border: "none",
                        background: "none"
                      }}
                    >
                      👁
                    </button>

                  </div>

                </div>

                {/* DISTRICT */}

                <div className="col-md-6 mb-3">

                  <label
                    className="mb-2 fw-semibold"
                    style={{
                      fontSize: "15px"
                    }}
                  >
                    District
                  </label>

                  <select
                    className="form-select"
                    name="district"
                    onChange={handleChange}
                    style={{
                      height: "50px",
                      borderRadius: "10px",
                      fontSize: "15px"
                    }}
                  >

                    <option value="">
                      Select district
                    </option>

                    {
                      tamilNaduDistricts.map(
                        (
                          district,
                          index
                        ) => (

                          <option
                            key={index}
                            value={district}
                          >
                            {district}
                          </option>

                        )
                      )
                    }

                  </select>

                </div>

                {/* LANGUAGE */}

                <div className="col-md-6 mb-3">

                  <label
                    className="mb-2 fw-semibold"
                    style={{
                      fontSize: "15px"
                    }}
                  >
                    Preferred Language
                  </label>

                  <select
                    className="form-select"
                    name="language"
                    onChange={handleChange}
                    style={{
                      height: "50px",
                      borderRadius: "10px",
                      fontSize: "15px"
                    }}
                  >

                    <option value="">
                      Select language
                    </option>

                    <option value="Tamil">
                      Tamil
                    </option>

                    <option value="English">
                      English
                    </option>

                  </select>

                </div>

              </div>

              {/* CAPTCHA */}

              <div className="mb-3">

                <label
                  className="fw-semibold mb-2"
                  style={{
                    fontSize: "15px"
                  }}
                >
                  Solve the math problem
                </label>

                <div
                  className="d-flex gap-2 align-items-center"
                >

                  <canvas
                    ref={canvasRef}
                    width="450"
                    height="70"
                    style={{
                      width: "100%",
                      maxWidth: "450px",
                      borderRadius: "10px",
                      border:
                        "1px solid #ddd",
                      background:
                        "#f7f1e8"
                    }}
                  />

                  <button
                    type="button"
                    className="btn btn-light border"
                    onClick={
                      generateCaptcha
                    }
                    style={{
                      height: "70px",
                      width: "80px",
                      borderRadius: "10px",
                      fontSize: "13px",
                      fontWeight: "600"
                    }}
                  >
                    ↻
                  </button>

                </div>

                <input
                  type="text"
                  className="form-control mt-3"
                  placeholder="Enter answer"
                  value={captchaInput}
                  onChange={(e) =>
                    setCaptchaInput(
                      e.target.value
                    )
                  }
                  style={{
                    height: "50px",
                    borderRadius: "10px",
                    fontSize: "15px"
                  }}
                />

              </div>

              {/* BUTTON */}

              <button
                type="submit"
                className="btn w-100 text-white mt-3"
                style={{
                  height: "55px",
                  borderRadius: "12px",
                  background:
                    "linear-gradient(to right,#2563eb,#1d4ed8)",
                  fontSize: "18px",
                  fontWeight: "600"
                }}
              >
                Register
              </button>

            </form>

            {/* OTP */}

            {
              otpSent && (

                <div className="mt-4">

                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) =>
                      setOtp(
                        e.target.value
                      )
                    }
                    style={{
                      height: "50px",
                      borderRadius: "10px"
                    }}
                  />

                  <button
                    className="btn btn-success w-100"
                    style={{
                      height: "50px",
                      borderRadius: "10px",
                      fontWeight: "600"
                    }}
                    onClick={verifyOtp}
                  >
                    Verify OTP
                  </button>

                </div>

              )
            }

            {/* LOGIN */}

            <div className="text-center mt-4">

              <p
                style={{
                  color: "#475569",
                  fontSize: "15px"
                }}
              >
                Already have an account?
              </p>

              <a
                href="/login"
                style={{
                  textDecoration: "none",
                  fontWeight: "600",
                  color: "#2563eb",
                  fontSize: "16px"
                }}
              >
                Login Here
              </a>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;