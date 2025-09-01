 function sendOTP() {
      const phone = document.getElementById("userPhone").value.trim();
      const otpMessage = document.getElementById("otpMessage");

      // Validate phone
      if (!/^\d{10}$/.test(phone)) {
        otpMessage.style.display = "block";
        otpMessage.className = "otp-message error";
        otpMessage.innerText = "❌ Please enter a valid 10-digit phone number.";
        return;
      }

      // Generate random OTP
      const otp = Math.floor(100000 + Math.random() * 900000);

      otpMessage.style.display = "block";
      otpMessage.className = "otp-message success";
      otpMessage.innerText = `✅ OTP Sent Successfully! Your OTP is ${otp}`;
    }